# StudyVault

A premium study-resource library. Black and burnt-orange glass design, built with
**Next.js 15 · React 19 · Tailwind CSS · Framer Motion · Supabase**, ready to deploy on **Netlify**.

## How it works

- **Students and visitors need no login.** They open the site, browse the subject folders, search, and view or download PDFs.
- **Only you (the teacher) can upload or delete.** Tap the small **Teacher** lock button, enter your passcode, and the
  Upload and Delete controls appear. Nobody else sees them, and the server refuses upload requests without the passcode.
- **Files live in Supabase Storage**, not in anyone's browser, so every phone and computer sees the same library.
- **Download counts** are stored in the database and shared by everyone.
- **Favorites** (the heart) are saved on each person's own device.

---

## Step 1. Create the Supabase project (database and file storage)

1. Go to https://supabase.com, sign up, and click **New project**. Choose any name, set a database password, pick the
   region nearest your students, and wait about two minutes.
2. Open **SQL Editor → New query**. Open `supabase/schema.sql` from this project in Notepad, copy everything, paste it in
   and click **Run**. You should see "Success".
3. Open **Project Settings → API** and keep this page open. You need three values from it:
   - **Project URL**
   - **anon public** key
   - **service_role** key (click "Reveal"). This one is a secret. Never post it or put it in the code.

## Step 2. Try it on your computer (optional)

1. Make a copy of `.env.example` named `.env.local` (in the same folder) and fill in the four values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...        (Project URL)
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...   (anon public key)
   SUPABASE_SERVICE_ROLE_KEY=...       (service_role key)
   ADMIN_PASSCODE=...                  (the passcode you will type for Teacher mode, 4+ characters, make it long)
   ```
2. In a terminal opened inside this folder: `npm install`, then `npm run dev`, then open http://localhost:3000.
3. Click **Teacher**, enter your passcode, upload a PDF, and check it from your phone.

## Step 3. Deploy to Netlify

Netlify builds this project straight from a GitHub repository.

1. **Put the project on GitHub.** Create a free account at https://github.com, make a **New repository**, and upload the
   project files (**Add file → Upload files**). Do **not** upload the `node_modules` or `.next` folders, or any
   `.env.local` file. Starting from a fresh unzip avoids this.
2. At https://app.netlify.com choose **Add new site → Import an existing project → GitHub** and pick the repository.
   Netlify detects Next.js by itself. `netlify.toml` already sets the build command and Node version.
3. Before deploying, open **Site configuration → Environment variables** and add the same four variables as above.
   For `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_PASSCODE`, tick **Contains secret values**.
4. Click **Deploy**. When it finishes, open your site address, click **Teacher**, and upload your first PDF.
5. If you change an environment variable later, go to **Deploys → Trigger deploy → Clear cache and deploy site**.

Prefer the command line? `npm i -g netlify-cli`, then `netlify login`, `netlify init`, add the four variables, and
`netlify deploy --prod --build`.

---

## Storage limits: 10 GB total and 500 MB per file

The app is set up for **10 GB** (the storage meter) and **500 MB per file** (`src/lib/config.ts` and the bucket in
`schema.sql`). Supabase itself has plan limits that sit above these settings:

| | Free plan | Pro plan (from $25 per month) |
| --- | --- | --- |
| Storage included | 1 GB | 100 GB |
| Largest single file | 50 MB, cannot be raised | up to 500 GB, you set it |

So to really use 10 GB and 500 MB files you need Supabase **Pro**. After upgrading, open **Storage → Settings** in Supabase
and set **Global file size limit** to 500 MB. On the free plan the site works normally for smaller files, and
anything over 50 MB is rejected by Supabase. To change the numbers shown in the app, edit `STORAGE_QUOTA_BYTES` and
`MAX_UPLOAD_BYTES` in `src/lib/config.ts` (and `file_size_limit` in `schema.sql`).

Large uploads go from the teacher's browser straight to Supabase, so they are not limited by Netlify. A 500 MB file
needs a steady connection; if one fails, upload it again.

## Troubleshooting

- **"Connect your Supabase project" screen.** The two `NEXT_PUBLIC_` variables are missing. Add them and redeploy.
- **Teacher says "not set up on this server".** `ADMIN_PASSCODE` or `SUPABASE_SERVICE_ROLE_KEY` is missing or was added
  after the last deploy. Redeploy.
- **Upload fails for files over 50 MB.** You are on the Supabase free plan. See the table above.
- **Netlify build fails mentioning secrets.** `netlify.toml` already exempts the two public Supabase values. If it still
  complains, make sure `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_PASSCODE` are not pasted into any file in the repository.
- **A file does not appear on another device.** Pull to refresh or reopen the tab. The library refreshes when a tab comes
  back into view and once a minute.
- **Forgot the passcode.** Change `ADMIN_PASSCODE` in Netlify and redeploy. Changing it also signs out any open teacher session.

## Security notes

- Visitors can read the library and download files. Nothing else. There are no write permissions for the public key in the database.
- Uploads and deletes run on the server, which checks the passcode (compared in constant time, stored in a
  `httpOnly` cookie) before using the service role key. The key and passcode are never sent to the browser.
- Files are in a **public** bucket so every file has a link that works on any phone. Anyone who has a file's link can open it,
  and the Share button copies that link. Do not upload anything private.
- Anyone can raise a file's download count by downloading it. The counter can only go up by one per request.

## Project layout

```
supabase/schema.sql         table, read-only public policy, download counter, public storage bucket
netlify.toml                build settings for Netlify
src/app/api/admin/*         teacher-only server routes: login, signed upload link, save, delete
src/lib/server/admin.ts     passcode check and the full-access Supabase client (server only)
src/lib/backend/cloud.ts    what the browser uses: public reads, download counter, upload with progress
src/components/             Glass UI, FileCard, FolderCard, SearchBox, TeacherDialog, BottomNav, ...
src/app/globals.css         the glass design system
```

Fonts (Sora, Inter, JetBrains Mono) load from Google Fonts. Offline, system fonts are used instead.
