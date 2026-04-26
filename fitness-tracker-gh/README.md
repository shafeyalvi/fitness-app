# 🏋️ Fitness Tracker

A modern fitness tracking app built with React, TypeScript, and Tailwind CSS.

## 🚀 Deploy to GitHub Pages (Step-by-Step)

### Method 1: Automatic via GitHub Actions (Recommended)

1. **Push this project to your GitHub repository**

2. **Update the repo name in `vite.config.ts`**  
   Open `vite.config.ts` and change `"/fitness-tracker/"` to match your repo name:
   ```ts
   base: "/YOUR-REPO-NAME/",
   ```

3. **Enable GitHub Pages with GitHub Actions**  
   - Go to your repo → **Settings** → **Pages**
   - Under **Source**, select **"GitHub Actions"**
   - Click **Save**

4. **Push to `main` branch**  
   The workflow in `.github/workflows/deploy.yml` will automatically build and deploy your app.

5. **Your site will be live at:**  
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

---

### Method 2: Manual Deploy via npm

```bash
# Install dependencies
npm install

# Build and deploy
npm run deploy
```

> Make sure your `vite.config.ts` `base` matches your repo name first.

---

## 💻 Local Development

```bash
npm install
npm run dev
```

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v3**
- **Framer Motion** (animations)
- **React Router v6** (HashRouter for GitHub Pages)
- **Lucide React** (icons)
