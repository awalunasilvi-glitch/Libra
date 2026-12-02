// ======================================
// KONEKSI DATABASE LIBRA - SUPABASE
// ======================================

const SUPABASE_URL = "https://jpsvjymyfqbybidfrhlm.supabase.co";

// Masukkan Publishable Key milik project LIBRA
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_LQShOyEU-GCmLjvzPVlslg_ZmNUsSff";

// Membuat koneksi Supabase
window.libraSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Koneksi database LIBRA berhasil disiapkan!");
