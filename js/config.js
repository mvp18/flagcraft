/* ==========================================================================
   FlagCraft — Live Cloud Backend & Bot Protection Configuration
   Connected to Cloudflare Workers + R2 (10 GB Free Tier!) + Turnstile
   Powers:
     - Email Sign-Up / Sign-In (PBKDF2 salted hashes + signed tokens)
     - Automatic Cross-Device Progress, Stars, Streaks & Traits Sync
     - Live 6-Character Multiplayer Group Rooms & Leaderboards
     - Turnstile-Protected, Rate-Limited In-App Issue Reporter -> GitHub Issues
     - Opt-In Usage Insights & Private Creator Dashboard
   ========================================================================== */

window.FlagCraftConfig = {
  CLOUDFLARE_API_URL: 'https://flagcraft-api.mvp18.workers.dev',
  TURNSTILE_SITEKEY: '0x4AAAAAAGnNqOFrSIJBBnxn',
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
