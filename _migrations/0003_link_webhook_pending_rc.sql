-- Preserve recurring webhook registrations after delivery.
-- NULL/empty rc means one-time payment/donation and can be deleted after delivery.
ALTER TABLE link_webhook_pending ADD COLUMN rc TEXT;
