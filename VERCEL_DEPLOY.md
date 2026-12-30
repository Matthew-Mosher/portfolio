# Deploying to Vercel — Step-by-Step Guide

Your portfolio is a static-first **Next.js App Router** site with all curated images in `public/images/` and all PDFs in `public/docs/` + `public/resume.pdf`. No backend server or paid plan is needed.

---

## Step 1: Optional — Keep Your GitHub Repo Lean
All photos and PDF reports used by the website are already copied and optimized inside `public/`. The 6 raw source folders in the root (`MSReport/`, `CordicReport/`, `slugmarineReport/`, `groundbounceReoirt/`, `mlopReport/`, `ddr3picturesReport/`) and `Resume.pdf` / `CVAgenticContext.txt` are not required for Vercel to build.

If you **don't** want to upload the raw source folders (or personal notes like `CVAgenticContext.txt`) to a public GitHub repo, append these lines to `.gitignore`:

```gitignore
# Raw source archives (already copied/optimized into /public)
/MSReport
/CordicReport
/slugmarineReport
/groundbounceReoirt
/mlopReport
/ddr3picturesReport
/CVAgenticContext.txt
```

*(Note: keep `public/resume.pdf`, `public/resume.tex`, `public/images/`, and `public/docs/` committed so your site serves them on Vercel!)*

---

## Step 2: Create a GitHub Repository
1. Go to [github.com/new](https://github.com/new).
2. Name it something clean like `portfolio` or `matthew-mosher-portfolio`.
3. Choose **Public** (or **Private** — Vercel free tier supports both).
4. **Do not** check "Add a README" or ".gitignore" (you already have them).
5. Click **Create repository**, and copy the repository URL (e.g., `https://github.com/Mohound22/portfolio.git`).

---

## Step 3: Push Your Project from PowerShell
Open PowerShell in `c:\Users\mohou\Desktop\Portfolio` and run:

```powershell
git init
git add .
git status
```

Double-check the file list in `git status` looks right (especially that `node_modules` and `.next` are **not** listed, and `public/docs/*.pdf` and `public/resume.pdf` **are** listed). Then commit and push:

```powershell
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Mohound22/portfolio.git
git push -u origin main
```

---

## Step 4: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Select your new `portfolio` repository and click **Import**.
4. Leave the default settings as-is — Vercel auto-detects Next.js:
   - **Framework Preset:** Next.js
   - **Root Directory:** `./`
   - **Build Command:** `next build`
   - **Output Directory:** `.next`
5. *(Optional)* To enable the Contact form to send emails directly instead of opening `mailto:`, expand **Environment Variables** and add:
   - **Key:** `NEXT_PUBLIC_FORMSPREE_ID`
   - **Value:** Your Formspree form ID from [formspree.io](https://formspree.io) (free tier).
6. Click **Deploy**.

Wait ~1–2 minutes. Vercel will build your site and give you a live URL like `https://matthew-mosher-portfolio.vercel.app`.

---

## Step 5: Verify Your Live Site
Once deployed, quickly click through:
- **Resume:** Click **Download PDF** (`/resume.pdf`) and **View TeX Source**.
- **Projects:** Open `PRJ-01`–`PRJ-05` and verify each **View PDF** / **Download** button opens the report PDF and images load crisply.
- **Contact:** Click **Copy** next to your email address.
- **Mobile:** Open the live URL on your phone to confirm layout and menu navigation.

---

## Step 6: Automatic Updates Later
Any time you swap a photo, fill in a `TODO` in `src/data/portfolio.ts`, or update `public/resume.pdf`, just run:

```powershell
git add .
git commit -m "Update portfolio content"
git push
```

Vercel automatically detects the push, rebuilds, and updates your live site within ~60 seconds.

---

## Step 7: Optional — Custom Domain
In Vercel: **Project → Settings → Domains → Add Domain** (e.g., `matthewmosher.dev`). Vercel provides exact DNS records and provisions free HTTPS automatically.
