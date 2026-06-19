<<<<<<< HEAD
# Abdul Rafay — Portfolio

A single-page scrolling portfolio. Everything lives on one page — scroll to move
through Home, Skills, Education, Achievements, Projects, Blog, Resume and Contact.
The nav highlights the section you're currently viewing and smooth-scrolls when clicked.

## Run locally (VS Code)

1. Install the **Live Server** extension in VS Code
2. `File → Open Folder` → select this folder
3. Right-click `index.html` → **Open with Live Server**
4. Site opens at `http://127.0.0.1:5500`

## Deploy to Vercel

### Option A — CLI (fastest)
```bash
npm i -g vercel
cd portfolio
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo → Framework preset: **Other**
4. Click **Deploy**

No build step. It's a static site; `vercel.json` is included.

## Structure
```
index.html        all sections in one scrolling page
css/style.css     styles
js/data.js        skills, projects, blog posts, socials
js/main.js        scroll-spy nav, animated name, blog engine
assets/           CV PDF
vercel.json       Vercel config
```
=======
# abdulrafay-portfolio
My Portfolio Website
>>>>>>> b3d04e1325a11c453290a6bcb91dc4b4826c8730
