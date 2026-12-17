# ProTrack — Community Progress Tracker

link:file:///C:/Users/IPTIF/Downloads/index.html
A zero-build community progress tracker (`index.html`, `style.css`, and `script.js`) with a clean, cool slate-sapphire aesthetic — ready to launch straight on **GitHub Pages**.

- Create any **Topic** (Gym, Study, Reading, Coding, Health — or custom)
- Add flexible **Elements** inside each topic:
  - **Checkbox** (daily sessions like Morning, Evening)
  - **Number Target** (e.g. Protein `130 g`, Pages `25`, Water `3 L`, Steps `8000`)
  - **Timer** (built-in stopwatch logged in minutes, e.g. Cardio `30 min`)
- **Multi-Profile Support**: switch between profiles, edit your active profile, or click **`+ New Profile`** in the sidebar footer to create and join topics with a new profile
- Track daily notes, streaks, 7-day dot strips, 12-week activity heatmap & element breakdown
- Stay connected with **Weekly & 30-Day Leaderboards** (podium + cheers) and **Topic Group Chat** (check-in cards + emoji reactions)
- **Invite friends with a real shareable link** (`#invite=...` works on GitHub Pages with no backend!)

## Deploy to GitHub Pages (2 minutes)

1. Create a new public repository on GitHub (e.g., `protrack`).
2. Upload **`index.html`**, **`style.css`**, and **`script.js`** (and optionally this `README.md`) to the root of the repository.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, select `main` and `/ (root)`, then click **Save**.
5. Wait ~1 minute and open `https://<your-username>.github.io/protrack/`.

Every invite link generated inside the app automatically uses your live GitHub Pages URL!

## Optional: Enable Live Cross-Device Sync (Free)

By default, ProTrack runs completely in the browser (`localStorage`), and `#invite=` links let friends join the exact same topic setup immediately.

If you want everyone's **check-ins, leaderboard scores, and group chat** to sync live across phones and laptops for free:

1. Open [Firebase Console](https://console.firebase.google.com/) and create a free project.
2. Go to **Build → Realtime Database → Create database**.
3. Use rules like these for a private community circle (or add Firebase Auth for public production apps):
   ```json
   {
     "rules": {
       "protrack": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
4. Copy your database URL (e.g. `https://your-project-default-rtdb.firebaseio.com`).
5. In ProTrack, click **Local Mode · GitHub Sync** (bottom-left), paste your URL, check **Enable automatic sync**, and click **Save & Connect**.
