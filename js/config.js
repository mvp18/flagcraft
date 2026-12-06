/* ==========================================================================
   FlagCraft — Live Cloud Backend Configuration
   Connected to Cloudflare Workers + R2 (10 GB Free Tier!)
   Powers:
     - Email Sign-Up / Sign-In (PBKDF2 salted hashes + signed tokens)
     - Automatic Cross-Device Progress, Stars, Streaks & Traits Sync
     - Live 6-Character Multiplayer Group Rooms & Leaderboards
   ========================================================================== */

window.FlagCraftConfig = {
  CLOUDFLARE_API_URL: 'https://flagcraft-api.mvp18.workers.dev',
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
