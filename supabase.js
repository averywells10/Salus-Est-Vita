// Loaded on every page, before script.js, so script.js can use "db"
// Project's address
const SUPABASE_URL = "https://jzkzzrrgavftbxzghmdf.supabase.co";
// Your project's PUBLIC key
const SUPABASE_ANON_KEY = "sb_publishable_NOcvWqVoUSv_-G9m11nraw_KOpiCv1w";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);