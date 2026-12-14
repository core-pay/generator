-- Store the resolved provider id with each pending webhook registration so inbound
-- provider callbacks can be verified against the correct provider JWKS.
ALTER TABLE link_webhook_pending ADD COLUMN provider_id TEXT;
