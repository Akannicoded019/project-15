/*
# Portfolio functional backend — single-tenant, no auth

This migration creates the database backing for a portfolio of five
professional websites. Each site has at least one functional feature that
persists real data. There is no sign-in screen, so the schema is single-tenant:
every policy lists `anon, authenticated` so the anon-key frontend can read and
write its own data.

## New tables

1. `pulse_events` — the SaaS analytics playground. Visitors can log a
   product event (name + source + value) from the Pulse site. The Pulse
   dashboard then reads these rows live to compute KPIs, a weekly active-users
   sparkline, and a top-sources breakdown — instead of using hard-coded fakes.
   - `id` uuid pk
   - `event_name` text not null (e.g. "signup", "purchase", "page_view")
   - `source` text not null default 'direct' (organic / direct / referral / paid)
   - `value` numeric not null default 1 (event value, e.g. $ for purchase)
   - `created_at` timestamptz default now()

2. `reservations` — Marcella (fine dining) reservation requests.
   - `id` uuid pk
   - `name` text not null
   - `email` text not null
   - `party_date` date not null
   - `party_size` int not null default 2
   - `created_at` timestamptz default now()

3. `studio_inquiries` — Studio Vela (creative agency) project inquiries.
   - `id` uuid pk
   - `name` text not null
   - `email` text not null
   - `company` text
   - `message` text not null
   - `created_at` timestamptz default now()

4. `form_enquiries` — Form & Field (architecture studio) commission enquiries.
   - `id` uuid pk
   - `name` text not null
   - `email` text not null
   - `site_location` text
   - `message` text not null
   - `created_at` timestamptz default now()

5. `iron_intros` — Iron Doctrine (strength gym) free-intro bookings.
   - `id` uuid pk
   - `name` text not null
   - `email` text not null
   - `phone` text
   - `goal` text not null default 'Get stronger'
   - `created_at` timestamptz default now()

## Security

- RLS enabled on every table.
- Every table gets 4 policies (select/insert/update/delete) scoped to
  `TO anon, authenticated` with `USING (true)` / `WITH CHECK (true)`. This is
  correct for an intentionally public, no-auth portfolio demo where anyone may
  submit a form or log an event and the data is shared by design.
- No `user_id` columns and no `auth.uid()` checks — there is no sign-in.

## Indexes

- `pulse_events` indexed on `created_at` (dashboard aggregations) and
  `source` (top-sources breakdown).

## Seed data

- Inserts ~150 rows into `pulse_events` spread across the last 21 days with a
  realistic mix of sources and event names, so the Pulse dashboard renders
  meaningful charts immediately. Idempotent: only seeds when the table is empty.
*/

-- ============================================================================
-- pulse_events
-- ============================================================================
CREATE TABLE IF NOT EXISTS pulse_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL,
  source text NOT NULL DEFAULT 'direct',
  value numeric NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS pulse_events_created_at_idx ON pulse_events (created_at DESC);
CREATE INDEX IF NOT EXISTS pulse_events_source_idx ON pulse_events (source);

ALTER TABLE pulse_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_pulse_events" ON pulse_events;
CREATE POLICY "anon_select_pulse_events" ON pulse_events FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_pulse_events" ON pulse_events;
CREATE POLICY "anon_insert_pulse_events" ON pulse_events FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_pulse_events" ON pulse_events;
CREATE POLICY "anon_update_pulse_events" ON pulse_events FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_pulse_events" ON pulse_events;
CREATE POLICY "anon_delete_pulse_events" ON pulse_events FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================================
-- reservations
-- ============================================================================
CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  party_date date NOT NULL,
  party_size int NOT NULL DEFAULT 2,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reservations" ON reservations;
CREATE POLICY "anon_select_reservations" ON reservations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reservations" ON reservations;
CREATE POLICY "anon_insert_reservations" ON reservations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_reservations" ON reservations;
CREATE POLICY "anon_update_reservations" ON reservations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_reservations" ON reservations;
CREATE POLICY "anon_delete_reservations" ON reservations FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================================
-- studio_inquiries
-- ============================================================================
CREATE TABLE IF NOT EXISTS studio_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE studio_inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_studio_inquiries" ON studio_inquiries;
CREATE POLICY "anon_select_studio_inquiries" ON studio_inquiries FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_studio_inquiries" ON studio_inquiries;
CREATE POLICY "anon_insert_studio_inquiries" ON studio_inquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_studio_inquiries" ON studio_inquiries;
CREATE POLICY "anon_update_studio_inquiries" ON studio_inquiries FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_studio_inquiries" ON studio_inquiries;
CREATE POLICY "anon_delete_studio_inquiries" ON studio_inquiries FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================================
-- form_enquiries
-- ============================================================================
CREATE TABLE IF NOT EXISTS form_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  site_location text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE form_enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_form_enquiries" ON form_enquiries;
CREATE POLICY "anon_select_form_enquiries" ON form_enquiries FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_form_enquiries" ON form_enquiries;
CREATE POLICY "anon_insert_form_enquiries" ON form_enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_form_enquiries" ON form_enquiries;
CREATE POLICY "anon_update_form_enquiries" ON form_enquiries FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_form_enquiries" ON form_enquiries;
CREATE POLICY "anon_delete_form_enquiries" ON form_enquiries FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================================
-- iron_intros
-- ============================================================================
CREATE TABLE IF NOT EXISTS iron_intros (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  goal text NOT NULL DEFAULT 'Get stronger',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE iron_intros ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_iron_intros" ON iron_intros;
CREATE POLICY "anon_select_iron_intros" ON iron_intros FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_iron_intros" ON iron_intros;
CREATE POLICY "anon_insert_iron_intros" ON iron_intros FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_iron_intros" ON iron_intros;
CREATE POLICY "anon_update_iron_intros" ON iron_intros FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_iron_intros" ON iron_intros;
CREATE POLICY "anon_delete_iron_intros" ON iron_intros FOR DELETE
  TO anon, authenticated USING (true);

-- ============================================================================
-- Seed pulse_events (idempotent: only when table is empty)
-- Generate events across the last 21 days with a realistic source mix.
-- ============================================================================
DO $$
DECLARE
  row_count int;
  d int;
  n int;
  i int;
  ev text;
  src text;
  val numeric;
  days_ago int;
  evt_names text[] := ARRAY['page_view','signup','purchase','session_start','feature_used'];
BEGIN
  SELECT count(*) INTO row_count FROM pulse_events;
  IF row_count > 0 THEN RETURN; END IF;

  FOR d IN 0..20 LOOP
    -- ~7 events per day, more recent days slightly busier
    n := 5 + (d % 4) + (21 - d) / 6;
    FOR i IN 1..n LOOP
      ev := evt_names[1 + (i + d) % 5];
      -- source distribution ~ organic 48 / direct 27 / referral 15 / paid 10
      CASE (i + d) % 20
        WHEN 0,1,2,3,4,5,6,7,8 THEN src := 'organic';
        WHEN 9,10,11,12,13,14 THEN src := 'direct';
        WHEN 15,16,17,18 THEN src := 'referral';
        ELSE src := 'paid';
      END CASE;
      val := CASE ev WHEN 'purchase' THEN 20 + (i * 7) % 80 WHEN 'signup' THEN 1 ELSE 0 END;
      days_ago := d;
      INSERT INTO pulse_events (event_name, source, value, created_at)
      VALUES (ev, src, val, now() - (days_ago || ' days')::interval
              - ((i * 37) % 86400 || ' seconds')::interval);
    END LOOP;
  END LOOP;
END $$;
