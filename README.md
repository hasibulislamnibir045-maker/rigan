# Rigan Speaks
Pure HTML/CSS/JS. Deploy: push to GitHub → import in Vercel (no build settings needed).
- Site: `/`  Admin: `/admin` (default password `rigan123` — change in Settings).
- Admin edits hero, about, what-I-do, gallery (photos/YouTube/Drive links), journey, events, social links. Images upload compressed.
- Data is stored in the browser (localStorage) for now: use Backup JSON. Supabase comes next: replace `Store.load/save` in `assets/js/store.js`.

## Supabase setup
1. Create a project at supabase.com. SQL Editor: run `database/schema.sql`.
2. Authentication > Users > Add user (your email + password).
3. Run the last commented line of schema.sql with your email to make it an admin.
4. Put Project URL and anon key in `js/config.js`, commit, deploy.
