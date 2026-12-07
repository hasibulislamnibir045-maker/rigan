# Rigan Speaks
Pure HTML/CSS/JS. Deploy: push to GitHub → import in Vercel (no build settings needed).
- Site: `/`  Admin: `/admin` (default password `rigan123` — change in Settings).
- Admin edits hero, about, what-I-do, gallery (photos/YouTube/Drive links), journey, events, social links. Images upload compressed.
- Data is stored in the browser (localStorage) for now: use Backup JSON. Supabase comes next: replace `Store.load/save` in `assets/js/store.js`.
