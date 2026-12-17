
import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL =
  "https://hqxxqhaxxbknqjiwdpzu.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_0dSMpNng0IwnuG-o6tf9gQ_LJVRV9d3";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
