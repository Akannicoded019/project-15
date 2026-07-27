import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!url || !anonKey) {
  throw new Error('Supabase env vars are missing. Expected VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
}

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: false },
});

// ---- Row types (hand-written to match the migration schema) ----

export type PulseEvent = {
  id: string;
  event_name: string;
  source: string;
  value: number;
  created_at: string;
};

export type Reservation = {
  id: string;
  name: string;
  email: string;
  party_date: string;
  party_size: number;
  created_at: string;
};

export type StudioInquiry = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  created_at: string;
};

export type FormEnquiry = {
  id: string;
  name: string;
  email: string;
  site_location: string | null;
  message: string;
  created_at: string;
};

export type IronIntro = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  goal: string;
  created_at: string;
};

export type PortfolioContact = {
  id: string;
  name: string;
  email: string;
  project_type: string | null;
  message: string;
  created_at: string;
};

// Insert payloads (no id / created_at — server defaults fill them)
export type PulseEventInsert = Omit<PulseEvent, 'id' | 'created_at'>;
export type ReservationInsert = Omit<Reservation, 'id' | 'created_at'>;
export type StudioInquiryInsert = Omit<StudioInquiry, 'id' | 'created_at'>;
export type FormEnquiryInsert = Omit<FormEnquiry, 'id' | 'created_at'>;
export type IronIntroInsert = Omit<IronIntro, 'id' | 'created_at'>;
export type PortfolioContactInsert = Omit<PortfolioContact, 'id' | 'created_at'>;
