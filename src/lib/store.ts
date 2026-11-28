import "server-only";
import { randomUUID } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { db } from "@/lib/db";

// All reading and writing of family data goes through here.
// Every function that touches a child takes the parentId and checks ownership,
// so one family can never see or change another family's data.

export type Parent = {
  id: string;
  email: string;
  password_hash: string;
  consent_version: string | null;
};

export type Child = {
  id: string;
  nickname: string;
  level: "P5" | "P6";
  avatar: string;
};

export type InviteCode = {
  code: string;
  note: string | null;
  max_uses: number;
  uses: number;
  active: number;
  created_at: number;
};

export function makeStore(conn: DatabaseSync) {
  const now = () => Date.now();

  /**
   * After a deletion, flush the database's temporary change log (the "-wal" file)
   * so no copy of the deleted data is left behind on disk.
   */
  function purgeDeletedData() {
    conn.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  }

  let depth = 0;
  /** Runs fn all-or-nothing. Safe to nest: inner calls join the outer one. */
  function transaction<T>(fn: () => T): T {
    if (depth > 0) {
      depth++;
      try {
        return fn();
      } finally {
        depth--;
      }
    }
    depth = 1;
    conn.exec("begin");
    try {
      const result = fn();
      conn.exec("commit");
      return result;
    } catch (err) {
      conn.exec("rollback");
      throw err;
    } finally {
      depth = 0;
    }
  }

  return {
    // ---------- Parents ----------
    createParent(email: string, passwordHash: string): string {
      const id = randomUUID();
      const t = now();
      conn
        .prepare("insert into parents (id, email, password_hash, created_at, last_active_at) values (?, ?, ?, ?, ?)")
        .run(id, email, passwordHash, t, t);
      return id;
    },
    findParentByEmail(email: string): Parent | undefined {
      return conn
        .prepare("select id, email, password_hash, consent_version from parents where email = ?")
        .get(email) as Parent | undefined;
    },
    findParentById(id: string): Parent | undefined {
      return conn
        .prepare("select id, email, password_hash, consent_version from parents where id = ?")
        .get(id) as Parent | undefined;
    },
    setPassword(parentId: string, passwordHash: string) {
      conn.prepare("update parents set password_hash = ? where id = ?").run(passwordHash, parentId);
      conn.prepare("delete from sessions where parent_id = ?").run(parentId);
    },
    /** Deletes the parent. The database cascade removes children and everything linked to them. */
    deleteParent(parentId: string): boolean {
      const deleted = conn.prepare("delete from parents where id = ?").run(parentId).changes === 1;
      purgeDeletedData();
      return deleted;
    },
    countParents(): number {
      return (conn.prepare("select count(*) as n from parents").get() as { n: number }).n;
    },

    // ---------- Sessions ----------
    createSession(tokenHash: string, parentId: string, days: number) {
      const t = now();
      conn
        .prepare("insert into sessions (token_hash, parent_id, created_at, expires_at) values (?, ?, ?, ?)")
        .run(tokenHash, parentId, t, t + days * 86_400_000);
      conn.prepare("delete from sessions where expires_at < ?").run(t);
    },
    findSession(tokenHash: string): { parent_id: string; email: string } | undefined {
      const row = conn
        .prepare(
          `select s.parent_id, p.email from sessions s join parents p on p.id = s.parent_id
           where s.token_hash = ? and s.expires_at > ?`,
        )
        .get(tokenHash, now()) as { parent_id: string; email: string } | undefined;
      if (row) conn.prepare("update parents set last_active_at = ? where id = ?").run(now(), row.parent_id);
      return row;
    },
    deleteSession(tokenHash: string) {
      conn.prepare("delete from sessions where token_hash = ?").run(tokenHash);
    },

    // ---------- Login throttling ----------
    loginLockedUntil(email: string): number | null {
      const row = conn.prepare("select locked_until from login_attempts where email = ?").get(email) as
        | { locked_until: number | null }
        | undefined;
      return row?.locked_until && row.locked_until > now() ? row.locked_until : null;
    },
    recordLoginFailure(email: string, maxFailures: number, lockMinutes: number) {
      const row = conn.prepare("select failures from login_attempts where email = ?").get(email) as
        | { failures: number }
        | undefined;
      const failures = (row?.failures ?? 0) + 1;
      const lock = failures >= maxFailures;
      conn
        .prepare(
          `insert into login_attempts (email, failures, locked_until) values (?, ?, ?)
           on conflict (email) do update set failures = excluded.failures, locked_until = excluded.locked_until`,
        )
        .run(email, lock ? 0 : failures, lock ? now() + lockMinutes * 60_000 : null);
    },
    clearLoginFailures(email: string) {
      conn.prepare("delete from login_attempts where email = ?").run(email);
    },

    // ---------- Consent ----------
    recordConsent(parentId: string, version: string, items: Record<string, boolean>) {
      transaction(() => {
        const t = now();
        conn.prepare("update parents set consent_version = ?, consented_at = ? where id = ?").run(version, t, parentId);
        conn
          .prepare("insert into consent_records (parent_id, consent_version, items, created_at) values (?, ?, ?, ?)")
          .run(parentId, version, JSON.stringify(items), t);
        conn.prepare("insert or ignore into parent_secrets (parent_id) values (?)").run(parentId);
      });
    },
    hasEverConsented(parentId: string): boolean {
      return Boolean(conn.prepare("select 1 from consent_records where parent_id = ? limit 1").get(parentId));
    },

    // ---------- Parent PIN ----------
    getPinState(parentId: string) {
      return conn
        .prepare("select pin_hash, failed_attempts, locked_until from parent_secrets where parent_id = ?")
        .get(parentId) as { pin_hash: string | null; failed_attempts: number; locked_until: number | null } | undefined;
    },
    setPinHash(parentId: string, pinHash: string) {
      conn
        .prepare(
          `insert into parent_secrets (parent_id, pin_hash, failed_attempts, locked_until) values (?, ?, 0, null)
           on conflict (parent_id) do update set pin_hash = excluded.pin_hash, failed_attempts = 0, locked_until = null`,
        )
        .run(parentId, pinHash);
    },
    setPinAttempts(parentId: string, failedAttempts: number, lockedUntil: number | null) {
      conn
        .prepare("update parent_secrets set failed_attempts = ?, locked_until = ? where parent_id = ?")
        .run(failedAttempts, lockedUntil, parentId);
    },

    // ---------- Children ----------
    listChildren(parentId: string): Child[] {
      return conn
        .prepare("select id, nickname, level, avatar from children where parent_id = ? order by created_at, rowid")
        .all(parentId) as Child[];
    },
    addChild(parentId: string, child: Omit<Child, "id">): string {
      const id = randomUUID();
      conn
        .prepare("insert into children (id, parent_id, nickname, level, avatar, created_at) values (?, ?, ?, ?, ?, ?)")
        .run(id, parentId, child.nickname, child.level, child.avatar, now());
      return id;
    },
    /** Deletes the child only if it belongs to this parent. Cascade removes all their data. */
    deleteChild(parentId: string, childId: string): boolean {
      const deleted =
        conn.prepare("delete from children where id = ? and parent_id = ?").run(childId, parentId).changes === 1;
      purgeDeletedData();
      return deleted;
    },
    countChildren(): number {
      return (conn.prepare("select count(*) as n from children").get() as { n: number }).n;
    },

    // ---------- Invite codes ----------
    /** Uses up one invite. Returns true if the code was valid. */
    redeemInvite(code: string): boolean {
      return (
        conn
          .prepare("update invite_codes set uses = uses + 1 where code = ? and active = 1 and uses < max_uses")
          .run(code.trim().toUpperCase()).changes === 1
      );
    },
    createInvite(code: string, note: string | null, maxUses: number) {
      conn
        .prepare("insert into invite_codes (code, note, max_uses, created_at) values (?, ?, ?, ?)")
        .run(code, note, maxUses, now());
    },
    setInviteActive(code: string, active: boolean) {
      conn.prepare("update invite_codes set active = ? where code = ?").run(active ? 1 : 0, code);
    },
    listInvites(): InviteCode[] {
      return conn.prepare("select * from invite_codes order by created_at desc").all() as InviteCode[];
    },

    transaction,
  };
}

export type Store = ReturnType<typeof makeStore>;

let cached: Store | undefined;
export function store(): Store {
  cached ??= makeStore(db());
  return cached;
}
