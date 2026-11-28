import { beforeEach, describe, expect, it } from "vitest";
import { openDatabase } from "@/lib/db";
import { makeStore, type Store } from "@/lib/store";

let s: Store;
let conn: ReturnType<typeof openDatabase>;

beforeEach(() => {
  conn = openDatabase(":memory:");
  s = makeStore(conn);
});

function count(table: string) {
  return (conn.prepare(`select count(*) as n from ${table}`).get() as { n: number }).n;
}

describe("families can't see each other's data", () => {
  it("lists only your own children", () => {
    const a = s.createParent("a@example.com", "h");
    const b = s.createParent("b@example.com", "h");
    s.addChild(a, { nickname: "Mei", level: "P5", avatar: "coral" });
    s.addChild(b, { nickname: "Arjun", level: "P6", avatar: "teal" });
    expect(s.listChildren(a).map((c) => c.nickname)).toEqual(["Mei"]);
  });

  it("won't delete another family's child", () => {
    const a = s.createParent("a@example.com", "h");
    const b = s.createParent("b@example.com", "h");
    const bChild = s.addChild(b, { nickname: "Arjun", level: "P6", avatar: "teal" });
    expect(s.deleteChild(a, bChild)).toBe(false);
    expect(s.listChildren(b)).toHaveLength(1);
  });
});

describe("deleting really deletes", () => {
  it("deleting a parent removes their children, consent, PIN and logins", () => {
    const a = s.createParent("a@example.com", "h");
    s.recordConsent(a, "v1", { guardian: true });
    s.setPinHash(a, "pinhash");
    s.createSession("tok", a, 30);
    s.addChild(a, { nickname: "Mei", level: "P5", avatar: "coral" });
    const keep = s.createParent("keep@example.com", "h");
    s.addChild(keep, { nickname: "Ali", level: "P6", avatar: "sun" });

    expect(s.deleteParent(a)).toBe(true);
    expect(count("parents")).toBe(1);
    expect(count("children")).toBe(1);
    expect(count("consent_records")).toBe(0);
    expect(count("parent_secrets")).toBe(0);
    expect(count("sessions")).toBe(0);
  });

  it("deleting a child keeps the parent and siblings", () => {
    const a = s.createParent("a@example.com", "h");
    const mei = s.addChild(a, { nickname: "Mei", level: "P5", avatar: "coral" });
    s.addChild(a, { nickname: "Jun", level: "P6", avatar: "teal" });
    expect(s.deleteChild(a, mei)).toBe(true);
    expect(s.listChildren(a).map((c) => c.nickname)).toEqual(["Jun"]);
  });
});

describe("logins", () => {
  it("emails are matched without caring about capital letters", () => {
    s.createParent("parent@example.com", "h");
    expect(s.findParentByEmail("PARENT@example.com")).toBeDefined();
  });
  it("expired sessions don't count", () => {
    const a = s.createParent("a@example.com", "h");
    s.createSession("old", a, -1);
    s.createSession("new", a, 30);
    expect(s.findSession("old")).toBeUndefined();
    expect(s.findSession("new")?.parent_id).toBe(a);
  });
  it("locks an email after too many wrong passwords", () => {
    for (let i = 0; i < 5; i++) s.recordLoginFailure("a@example.com", 5, 15);
    expect(s.loginLockedUntil("a@example.com")).toBeGreaterThan(Date.now());
    s.clearLoginFailures("a@example.com");
    expect(s.loginLockedUntil("a@example.com")).toBeNull();
  });
  it("resetting a password logs the parent out everywhere", () => {
    const a = s.createParent("a@example.com", "h");
    s.createSession("tok", a, 30);
    s.setPassword(a, "new");
    expect(s.findSession("tok")).toBeUndefined();
  });
});

describe("consent with an invite code", () => {
  it("saves consent and uses up the invite together", () => {
    const a = s.createParent("a@example.com", "h");
    s.createInvite("ABCD2345", null, 1);
    const ok = s.transaction(() => {
      if (!s.redeemInvite("ABCD2345")) return false;
      s.recordConsent(a, "v1", { guardian: true });
      return true;
    });
    expect(ok).toBe(true);
    expect(s.hasEverConsented(a)).toBe(true);
    expect(s.listInvites()[0].uses).toBe(1);
  });
  it("undoes everything if something fails part-way", () => {
    const a = s.createParent("a@example.com", "h");
    s.createInvite("ABCD2345", null, 1);
    expect(() =>
      s.transaction(() => {
        s.redeemInvite("ABCD2345");
        throw new Error("boom");
      }),
    ).toThrow("boom");
    expect(s.listInvites()[0].uses).toBe(0);
    expect(s.hasEverConsented(a)).toBe(false);
  });
});

describe("invite codes", () => {
  it("can be used only as many times as allowed", () => {
    s.createInvite("ABCD2345", null, 2);
    expect(s.redeemInvite("abcd2345")).toBe(true);
    expect(s.redeemInvite("ABCD2345")).toBe(true);
    expect(s.redeemInvite("ABCD2345")).toBe(false);
  });
  it("can be switched off", () => {
    s.createInvite("WXYZ6789", null, 5);
    s.setInviteActive("WXYZ6789", false);
    expect(s.redeemInvite("WXYZ6789")).toBe(false);
  });
  it("rejects unknown codes", () => {
    expect(s.redeemInvite("NOPE2222")).toBe(false);
  });
});
