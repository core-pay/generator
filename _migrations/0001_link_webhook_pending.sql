-- Pending webhook registrations from GET /link (wh + optional data), keyed by payment-id.
CREATE TABLE IF NOT EXISTS link_webhook_pending (
	id TEXT PRIMARY KEY,
	wh TEXT NOT NULL,
	data TEXT,
	created_at TEXT NOT NULL
);
