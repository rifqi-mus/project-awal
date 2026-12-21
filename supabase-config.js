// Konfigurasi Supabase untuk Kopi Senja Tuban (Live Demo)
// Ganti nilai di bawah dengan Project URL dan Anon Public Key dari Dashboard Supabase Anda.
const SUPABASE_URL = "https://aamaqitdoywoplmbkcyy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_UBXwRqIf4IZieb-3ybZNvg_vKKDtjJr";

const isSupabaseConfigured =
  typeof SUPABASE_URL === "string" &&
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_PROJECT_REF") &&
  typeof SUPABASE_ANON_KEY === "string" &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_KEY");

// Objek global yang digunakan oleh app.js
window.supabaseClient =
  isSupabaseConfigured && window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
