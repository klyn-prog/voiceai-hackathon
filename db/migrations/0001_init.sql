-- ChitChamp: Phase 1 — parents, login sessions, consent, child profiles, parent PIN, invite codes.
--
-- Deletion rule: every table holding a family's data links back to `parents`
-- (or `children`) with ON DELETE CASCADE, so deleting a parent or a child really
-- removes everything underneath it. Later phases must follow the same rule.
-- Times are stored as milliseconds since 1970 (JavaScript Date.now()).

create table parents (
  id text primary key,
  email text not null unique collate nocase,
  password_hash text not null,
  created_at integer not null,
  last_active_at integer not null,
  consent_version text,
  consented_at integer
);

-- Logged-in devices. We store only a fingerprint (hash) of each login token.
create table sessions (
  token_hash text primary key,
  parent_id text not null references parents (id) on delete cascade,
  created_at integer not null,
  expires_at integer not null
);
create index sessions_parent_idx on sessions (parent_id);

-- Exactly what the parent agreed to, and when (PDPA evidence).
create table consent_records (
  id integer primary key autoincrement,
  parent_id text not null references parents (id) on delete cascade,
  consent_version text not null,
  items text not null,
  created_at integer not null
);
create index consent_records_parent_idx on consent_records (parent_id);

create table parent_secrets (
  parent_id text primary key references parents (id) on delete cascade,
  pin_hash text,
  failed_attempts integer not null default 0,
  locked_until integer
);

create table children (
  id text primary key,
  parent_id text not null references parents (id) on delete cascade,
  nickname text not null check (length(nickname) between 1 and 20),
  level text not null check (level in ('P5', 'P6')),
  avatar text not null default 'coral',
  created_at integer not null
);
create index children_parent_idx on children (parent_id);

create table invite_codes (
  code text primary key check (code = upper(code)),
  note text,
  max_uses integer not null default 1 check (max_uses > 0),
  uses integer not null default 0,
  active integer not null default 1,
  created_at integer not null
);

-- Slows down password guessing: too many wrong passwords locks that email for a while.
create table login_attempts (
  email text primary key collate nocase,
  failures integer not null default 0,
  locked_until integer
);
