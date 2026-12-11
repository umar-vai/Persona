-- Persona accounts and the Qard (interest free loan) pool.
-- Amounts are whole units of the pool currency (see POOL_CURRENCY in wrangler.jsonc).
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  google_sub TEXT UNIQUE,
  email TEXT,
  name TEXT,
  picture TEXT,
  role TEXT NOT NULL DEFAULT 'member',
  created_at INTEGER NOT NULL,
  last_login INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS loans (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  amount INTEGER NOT NULL,
  category TEXT NOT NULL,
  reason TEXT NOT NULL,
  months INTEGER NOT NULL,
  payout TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_note TEXT,
  created_at INTEGER NOT NULL,
  decided_at INTEGER,
  released_at INTEGER,
  closed_at INTEGER
);
CREATE INDEX IF NOT EXISTS loans_user ON loans(user_id);
CREATE INDEX IF NOT EXISTS loans_status ON loans(status);

-- The pool is the sum of this ledger. deposit and repay add, release subtracts.
CREATE TABLE IF NOT EXISTS ledger (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL CHECK (kind IN ('deposit','release','repay')),
  amount INTEGER NOT NULL CHECK (amount > 0),
  loan_id TEXT,
  donor TEXT,
  note TEXT,
  by_user TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS ledger_loan ON ledger(loan_id);
