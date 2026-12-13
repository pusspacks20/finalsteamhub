/*
# Create app_state table for shared lesson focus and star ratings

1. Purpose
- Replaces the broken Google Apps Script cloud-sync backend used by the
  InFocus lesson mode and the cross-device star rating system.
- The page will read and write two shared values through this table:
  - key 'dt_steam_infocus_v1'  -> the current InFocus lesson configuration
  - key 'dt_steam_hub_ratings_v1' -> the shared star rating bank

2. New Tables
- `app_state`
  - `key` (text, primary key) - stable identifier for the shared value
  - `value` (jsonb, not null) - the JSON payload (lesson config or ratings)
  - `updated_at` (timestamp) - last write time, auto-updated by trigger

3. Security
- Enable Row Level Security on `app_state`.
- This is a single-tenant, no-sign-in classroom app: every student device
  reads and writes the same shared data with the anon key. Policies are
  therefore intentionally public (USING (true) / WITH CHECK (true)) for
  anon + authenticated, documented here as deliberate, not a shortcut.
- Explicit grants: SELECT, INSERT, UPDATE, DELETE for anon and
  authenticated so the Data API (REST) can reach every row.

4. Notes
- Idempotent: safe to re-run (IF NOT EXISTS / DROP POLICY IF EXISTS / OR REPLACE).
- No auth is used by this app; anon access is required for it to work.
- Custom trigger function sets updated_at on every update.
*/

CREATE TABLE IF NOT EXISTS app_state (
  key text PRIMARY KEY,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE OR REPLACE FUNCTION set_app_state_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_app_state_updated_at ON app_state;
CREATE TRIGGER trg_app_state_updated_at
BEFORE UPDATE ON app_state
FOR EACH ROW EXECUTE FUNCTION set_app_state_updated_at();

ALTER TABLE app_state ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON app_state TO anon, authenticated;

DROP POLICY IF EXISTS "Public read app_state" ON app_state;
CREATE POLICY "Public read app_state"
ON app_state FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public insert app_state" ON app_state;
CREATE POLICY "Public insert app_state"
ON app_state FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public update app_state" ON app_state;
CREATE POLICY "Public update app_state"
ON app_state FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete app_state" ON app_state;
CREATE POLICY "Public delete app_state"
ON app_state FOR DELETE
TO anon, authenticated
USING (true);
