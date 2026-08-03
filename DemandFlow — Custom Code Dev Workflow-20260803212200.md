# DemandFlow — Custom Code Dev Workflow

How we write, test, and deploy custom JavaScript and CSS for Webflow projects.
* * *
## How It Works (The Big Picture)
We write custom code in **VSCode**, push it to **GitHub**, and it auto-deploys to **Cloudflare Pages** (a free global CDN). Our Webflow sites load the code from Cloudflare via a `<script>` tag.

During development, a Chrome extension called **Requestly** intercepts the Cloudflare request in your browser and redirects it to a local dev server running on your machine. This gives you instant live-reload while you code — but only you see the changes. Everyone else (the team, clients) still sees the production version until you push to GitHub.

```scala
Your browser (with Requestly ON):
  Webflow page → requests main.js → Requestly intercepts → localhost (Vite) → live changes

Everyone else's browser:
  Webflow page → requests main.js → Cloudflare Pages → production code
```

When you push to `main`, Cloudflare auto-builds and deploys in ~30–60 seconds. Same URL, new code.
* * *
##   

## One-Time Setup
You only need to do this once on each machine you work from.

### 1\. Install the tools
*   **Node.js** (v18+) — [nodejs.org](https://nodejs.org/)
*   **Git** — [git-scm.com](https://git-scm.com/)
*   **VSCode** — [code.visualstudio.com](https://code.visualstudio.com/)
*   **Chrome** with the [Requestly extension](https://chromewebstore.google.com/detail/requestly/mdnleldcmiljblolnjhpnblkcekpdkpa)
###   

### 2\. Set your VSCode terminal to Git Bash (Windows only)
VSCode defaults to PowerShell on Windows, which doesn't support the Unix commands we use.
1. Press `Ctrl+Shift+P` → type **"Terminal: Select Default Profile"**
2. Choose **Git Bash**
3. Close the current terminal and open a new one with `` Ctrl+` ``
If you're on Mac, the default terminal is fine.
###   

### 3\. Configure Git

```verilog
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

###   

### 4\. Authenticate with GitHub
The simplest method is HTTPS with a Personal Access Token:
1. Go to GitHub → **Settings** → **Developer Settings** → **Personal Access Tokens** → **Tokens (classic)**
2. Click **Generate new token (classic)**
3. Name it (e.g. "Work laptop"), check the **repo** scope, generate
4. **Copy the token** — you won't see it again
5. When Git asks for a password during `git push`, paste the token instead of your GitHub password

* * *
## Joining an Existing Project
If a repo already exists and you need to work on it:

```bash
git clone https://github.com/hishaamfataar/project-name.git
cd project-name
npm install
```

Done. You have the full project. Now skip to **Setting Up Requestly** below, then go straight to **Daily Development Workflow**.
* * *
##   

## Creating a New Project From Scratch
Follow these steps when starting custom code for a new Webflow site.
###   

### 1\. Scaffold the project
Pick a folder for your projects (not inside OneDrive/Google Drive — cloud sync breaks Git). For example:

```perl
# Windows
mkdir -p /c/users/YOUR_NAME/projects/project-name && cd /c/users/YOUR_NAME/projects/project-name

# Mac
mkdir -p ~/projects/project-name && cd ~/projects/project-name
```

Then:

```css
npm init -y
npm install vite terser --save-dev
mkdir -p src/components src/utils public
touch src/main.js vite.config.js
```

###   

### 2\. Configure Vite
Open `vite.config.js` and paste:

```javascript
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 5173,
    cors: true,
  },

  build: {
    rollupOptions: {
      input: resolve(__dirname, 'src/main.js'),
      output: {
        entryFileNames: 'main.js',
        format: 'iife',
        dir: resolve(__dirname, 'dist'),
      },
    },
    minify: 'terser',
  },
});
```

###   

### 3\. Add NPM scripts
Open `package.json` and replace the `"scripts"` block:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

###   

### 4\. Create the entry file
Open `src/main.js`:

```javascript
// src/main.js
// import { initAnimations } from './components/animations';

document.addEventListener('DOMContentLoaded', function () {
  console.log('[project-name] — loaded');

  // initAnimations();
});
```

###   

### 5\. Create .gitignore
Create a file called `.gitignore` in the project root:

```verilog
node_modules/
dist/
.DS_Store
```

###   

### 6\. Push to GitHub
Create a **private** repo on GitHub ([github.com](http://github.com) → New Repository → set to **Private**). **Don't** tick "Add a README" — leave it empty.

```cs
git init
git add .
git commit -m "initial setup"
git branch -M main
git remote add origin https://github.com/hishaamfataar/project-name.git
git push -u origin main
```

###   

### 7\. Connect Cloudflare Pages
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Authorize GitHub access (first time only)
3. Select your repo
4. Configure build settings:

| Setting | Value |
| ---| --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |

1. Click **Save and Deploy**
Your code is now live at:

```plain
https://project-name.pages.dev/main.js
```

###   

### 8\. Add the script tag in Webflow
Go to **Page Settings → Before </body> tag** (page-specific) or **Project Settings → Footer Code** (site-wide):

```xml
<script src="https://project-name.pages.dev/main.js"></script>
```

This URL never changes. Every push to `main` auto-updates what it serves.
If the project also uses a custom CSS file, place it in the `public/` folder (not `src/`). Vite copies `public/` files as-is. Add it in Webflow above the script tag:

```xml
<link rel="stylesheet" href="https://project-name.pages.dev/styles.css">
<script src="https://project-name.pages.dev/main.js"></script>
```

* * *

## Setting Up Requestly
You need one redirect rule per file, per project. This only affects your browser — no one else sees your local code.
### For the JS file:
1. Open Requestly → **New Rule** → **Redirect Request**

| Field | Value |
| ---| --- |
| Rule name | `project-name JS → local` |
| If request URL contains | `project-name.pages.dev/main.js` |
| Redirect to | `http://localhost:5173/src/main.js` |

### For a CSS file (if the project has one):

| Field | Value |
| ---| --- |
| Rule name | `project-name CSS → local` |
| If request URL contains | `project-name.pages.dev/styles.css` |
| Redirect to | `http://localhost:5173/styles.css` |

> **Note:** The JS redirect points to `/src/main.js` (because Vite serves source files from `src/`). The CSS redirect points to `/styles.css` (because files in `public/` are served from the root).

Group your rules into folders per project so you can toggle them on/off together.
**Keep your Requestly rules toggled OFF when you're not actively developing.** Otherwise your browser will try to load from localhost when Vite isn't running and the scripts will fail silently.

* * *
## Daily Development Workflow

```markdown
1.  Open your terminal, cd into the project folder
2.  Run `npm run dev`                       → Vite starts on localhost:5173
3.  Toggle ON your Requestly rules          → your browser loads local code
4.  Open the Webflow page in Chrome         → you see your local changes
5.  Code in VSCode, save                    → browser updates instantly
6.  Repeat
7.  Toggle OFF your Requestly rules
8.  Stop the dev server (Ctrl+C)
```

* * *
## Deploying to Production
When your changes are ready to go live:

```sql
git add .
git commit -m "feat: add hero scroll animations"
git push
```

Cloudflare Pages auto-builds and deploys. The same URL ([`project-name.pages.dev/main.js`](http://project-name.pages.dev/main.js)) now serves the new code. Takes ~30–60 seconds.

Your team may need to **hard-refresh** (Ctrl+Shift+R / Cmd+Shift+R) to bypass browser cache.
* * *
## Switching Machines
All your code lives on GitHub, so switching machines is simple.

**On the new machine:**

```bash
git clone https://github.com/hishaamfataar/project-name.git
cd project-name
npm install
```

Set up your Requestly rules in Chrome, and you're back in the dev loop.
**When switching between machines**, always pull before you start:

```plain
git pull
```

And always push when you're done. This keeps both machines in sync.

* * *
## Project File Structure

```java
project-name/
├── public/              ← static files (CSS, images) — copied as-is to dist/
│   └── styles.css
├── src/                 ← your code — Vite bundles this
│   ├── main.js          ← entry point, imports everything
│   ├── components/      ← feature init functions (slider.js, modal.js, etc.)
│   └── utils/           ← shared helpers (debounce.js, etc.)
├── dist/                ← build output (auto-generated, gitignored)
├── vite.config.js       ← Vite configuration
├── package.json         ← dependencies and scripts
└── .gitignore           ← tells Git what to ignore
```

* * *
## Writing Code — Key Points
### ES6 Modules
You can use `import` and `export` freely in your source files. Vite compiles everything into a single bundled file at build time — Webflow never sees any module syntax.

```javascript
// Importing
import { initSlider } from './components/slider';
import { debounce } from './utils/debounce';

// Exporting
export function initAnimations() { /* ... */ }
```

### External Libraries (GSAP, Swiper, Finsweet)
These are loaded via CDN in Webflow's project settings — not bundled in our code. They're available as globals, so you reference them directly:

```javascript
// No import needed — gsap is loaded via Webflow CDN
export function initAnimations() {
  gsap.from('[data-el="hero"]', { opacity: 0, y: 40 });
}
```

### Coding Conventions
*   **Selectors:** Always use `data-*` attributes (`data-el`, `data-component`), never CSS class names
*   **Variables:** Use `const` and `let` — never `var`
*   **Null checks:** Always check if an element exists before using it
*   **Duplicate guards:** Use `dataset.jsInit` or destroy-before-create patterns
*   **Repeatable components:** Use `querySelectorAll` + loop, not `querySelector`
*   **Cleanup:** Remove all `console.log` before deploying
*   **Wrap in DOMContentLoaded:** All page code goes inside the listener in `main.js`

```javascript
// ✅ Correct pattern
export function initFeature() {
  const el = document.querySelector('[data-component="feature"]');
  if (!el) return;
  if (el.dataset.jsInit === 'true') return;
  el.dataset.jsInit = 'true';

  // Your code here
}
```

* * *
## Quick Reference

| Action | Command / Location |
| ---| --- |
| Start dev server | `npm run dev` |
| Stop dev server | `Ctrl+C` |
| Build locally (optional) | `npm run build` |
| Deploy to production | `git add . → git commit → git push` |
| Pull latest changes | `git pull` |
| Clone an existing project | `git clone URL → cd folder → npm install` |
| Production URL (JS) | [](https://project-name.pages.dev/main.js) |
| Production URL (CSS) | [](https://project-name.pages.dev/styles.css) |
| Local dev URL (JS) | `http://localhost:5173/src/main.js` |
| Local dev URL (CSS) | `http://localhost:5173/styles.css` |
| Requestly rule (JS) | `project-name.pages.dev/main.js` → `localhost:5173/src/main.js` |
| Requestly rule (CSS) | `project-name.pages.dev/styles.css` → `localhost:5173/styles.css` |
| Webflow code location | Page Settings → Before `</body>` or Project Settings → Footer Code |

* * *
## Troubleshooting
**"localhost refused to connect" on the Webflow page:** Your Vite dev server isn't running. Run `npm run dev` in the project folder.
**Changes aren't showing in the browser:** Check that your Requestly rule is toggled on. If Requestly is on and you're still not seeing changes, hard-refresh with Ctrl+Shift+R.
**`npm run dev`** **fails:** Make sure you've run `npm install` in the project folder first.
**`git push`** **is rejected:** Run `git pull` first to grab any changes that were pushed from another machine, then push again.
**Cloudflare build fails:** Check the build logs in your Cloudflare dashboard (Workers & Pages → your project → Deployments). Usually it's a missing dependency or a syntax error in your code.
**Visiting** **`localhost:5173`** **shows a blank page:** That's normal. Vite isn't serving a webpage — it's serving your JS file. Open your Webflow page in Chrome instead (with Requestly on). If you want to verify Vite is running, visit [`http://localhost:5173/src/main.js`](http://localhost:5173/src/main.js) directly — you should see your code.
**PowerShell doesn't recognize commands like** **`touch`** **or** **`mkdir -p`** **(Windows):** Switch your VSCode terminal to Git Bash: `Ctrl+Shift+P` → "Terminal: Select Default Profile" → Git Bash.