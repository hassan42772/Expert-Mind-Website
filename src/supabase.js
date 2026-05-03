import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ciqfrphyavpmfdrqquus.supabase.co";
const supabaseAnonKey = "sb_publishable_Z08tBDFMOSaEJVUJzPalww_DLxu2-17";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);