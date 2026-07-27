/*
# Portfolio contact submissions — single-tenant, no auth

Adds a `portfolio_contacts` table so the portfolio's contact form persists
real messages to the database, consistent with the other functional features.

## New table

- `portfolio_contacts`
  - `id` uuid pk
  - `name` text not null
  - `email` text not null
  - `project_type` text (e.g. "Web app", "Brand identity", "Other")
  - `message` text not null
  - `created_at` timestamptz default now()

## Security

- RLS enabled.
- 4 policies (select/insert/update/delete) scoped to `TO anon, authenticated`
  with `USING (true)` / `WITH CHECK (true)` — the portfolio is a no-auth public
  site and the contact form is intentionally open, same pattern as the other
  five tables.
*/

CREATE TABLE IF NOT EXISTS portfolio_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE portfolio_contacts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_portfolio_contacts" ON portfolio_contacts;
CREATE POLICY "anon_select_portfolio_contacts" ON portfolio_contacts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_portfolio_contacts" ON portfolio_contacts;
CREATE POLICY "anon_insert_portfolio_contacts" ON portfolio_contacts FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_portfolio_contacts" ON portfolio_contacts;
CREATE POLICY "anon_update_portfolio_contacts" ON portfolio_contacts FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_portfolio_contacts" ON portfolio_contacts;
CREATE POLICY "anon_delete_portfolio_contacts" ON portfolio_contacts FOR DELETE
  TO anon, authenticated USING (true);
