/* ============================================================
   WALKELAS — Konfigurasi Supabase
   ------------------------------------------------------------
   CARA MENGISI:
   1. Buat akun gratis di https://supabase.com
   2. Buat project baru, buka menu Settings -> API
   3. Salin "Project URL" ke SUPABASE_URL di bawah
   4. Salin "anon public" key ke SUPABASE_ANON_KEY
   5. JANGAN PERNAH menaruh "service_role" key di file ini!

   Setelah diisi, simpan file ini lalu buka index.html
   lewat browser (atau hosting di GitHub Pages).
   ============================================================ */

const SUPABASE_URL = 'PASTE_URL_SUPABASE_ANDA_DISINI';
const SUPABASE_ANON_KEY = 'PASTE_ANON_KEY_ANDA_DISINI';

/* Jangan ubah baris di bawah ini. */
window.WALKELAS_CONFIG = { SUPABASE_URL, SUPABASE_ANON_KEY };
