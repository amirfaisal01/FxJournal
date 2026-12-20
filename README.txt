FOREX JOURNAL — PWA FOR GITHUB PAGES

INSTALL / DEPLOY
1. Extract this ZIP.
2. Copy every extracted file and the icons folder into the same directory as
   your current index.html in the FxJournal GitHub repository.
3. Replace index.html; keep your other repository files.
4. Commit and push to the branch used by GitHub Pages. Wait for deployment.
5. Open your HTTPS GitHub Pages address and refresh.

IPHONE
Open the deployed website in Safari > Share > Add to Home Screen.
If shown, enable Open as Web App, then tap Add.
Open Forex Journal using the new Home Screen icon.
You may need to sign in again in the installed app.

ANDROID
Open the deployed website in Chrome > menu > Add to Home screen or Install app
(the label depends on the browser and device). Confirm installation.

PRIVACY AND UPDATES
The original Supabase project URL, publishable key, authentication,
dashboard and trade functions have been preserved.
The service worker caches only these public installation assets: icons,
manifest and a standalone offline message. The live index is network-first.
Supabase API calls, auth responses, settings, trades, and screenshots are not
stored in the service worker cache. Existing Supabase SDK session storage is
unchanged. Keep Supabase RLS and storage access policies enabled.
Internet is required for journal functions; no offline trade editing or sync.
For future edits to cached static assets, increment the cache version in sw.js.

MT5 MANUAL SYNC
See the package START_HERE.txt before using the MT5 History tab.
Install the supplied Supabase migration and desktop MQL5 script separately.
