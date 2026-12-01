-- Cloudflare D1. Do not put user secrets or card data in this database.
CREATE TABLE IF NOT EXISTS orders (
 id TEXT PRIMARY KEY,
 user_id TEXT NOT NULL,
 sku TEXT NOT NULL,
 amount INTEGER NOT NULL CHECK(amount>0),
 currency TEXT NOT NULL DEFAULT 'MXN',
 status TEXT NOT NULL,
 preference_id TEXT,
 payment_id TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS orders_user ON orders(user_id,created_at);
CREATE INDEX IF NOT EXISTS orders_payment ON orders(payment_id);
CREATE TABLE IF NOT EXISTS grants (
 order_id TEXT NOT NULL REFERENCES orders(id),
 user_id TEXT NOT NULL,
 sku TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 PRIMARY KEY(order_id,sku)
);
CREATE INDEX IF NOT EXISTS grants_user ON grants(user_id,sku,active);
