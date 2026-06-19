# Abdul Rafay — Portfolio

Personal portfolio website for **Abdul Rafay** — Software Engineer, Web Developer & Agentic AI enthusiast. Final Year BS Software Engineering student at Capital University of Science and Technology (CUST), Islamabad.

🔗 **Live site:** _add your deployed link here (e.g. GitHub Pages / Vercel / Netlify)_

---

## ✨ Features

- **Animated loading screen** — percentage-based progress bar with rotating status messages ("Loading 3D environment", "Creating portfolio", etc.)
- **Dark / Light theme toggle** with persistent preference (saved in `localStorage`)
- **Animated hero section** — typewriter effect, terminal-style intro, animated stat counters
- **Interactive 3D Spline scene** that follows the cursor
- **Scroll-triggered animations** (powered by [AOS](https://michalsnik.github.io/aos/)) that replay on scroll up and down
- **Skills section** with animated proficiency bars
- **Education & Experience timeline**
- **Achievements & certifications grid**
- **Projects showcase** with category filtering (AI, Web, Blockchain, IoT)
- **Dev Journal / Blog** — write, search, tag-filter, like, and delete posts (saved locally in your browser via `localStorage`)
- **Resume viewer** — inline PDF preview + download
- **Contact form** — opens a pre-filled email via `mailto:`
- **Fully responsive** — works across desktop, tablet, and mobile

---

## 🛠️ Tech Stack

- **HTML5 / CSS3** — no frameworks, custom CSS with CSS variables for theming
- **Vanilla JavaScript** — no build step required
- **[AOS](https://michalsnik.github.io/aos/)** — scroll animations
- **[Spline](https://spline.design/)** — interactive 3D viewer
- **Google Fonts** — Orbitron, Inter, JetBrains Mono

---

## 📁 Project Structure

```
.
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styling, theme variables, animations
├── js/
│   ├── main.js          # App logic — init, loader, blog, projects, scroll-spy
│   └── data.js          # Site content — skills, projects, certs, blog posts
└── assets/
    └── Abdul_Rafay_CV.pdf
```

---

## 🚀 Getting Started

No build tools or dependencies required — it's a static site.

1. **Clone the repository**
   ```bash
   git clone https://github.com/iabdul-rafay/abdulrafay-portfolio.git
   cd abdulrafay-portfolio
   ```

2. **Open it locally**

   Simply open `index.html` in your browser, or serve it with a local server for the best experience (some browsers restrict local file features):
   ```bash
   # Python 3
   python -m http.server 8000

   # or with Node
   npx serve
   ```

3. Visit `http://localhost:8000` in your browser.

---

## ✏️ Customization

- **Site content** (skills, projects, certifications, blog posts, social links) lives in `js/data.js`
- **Colors / theme** are defined as CSS variables at the top of `css/style.css` under `html[data-theme="dark"]` and `html[data-theme="light"]`
- **Resume** — replace `assets/Abdul_Rafay_CV.pdf` with your own PDF

---

## 📬 Contact

- **Email:** [iamrafay64@gmail.com](mailto:iamrafay64@gmail.com)
- **GitHub:** [github.com/iabdul-rafay](https://github.com/iabdul-rafay)
- **Location:** Rawalpindi / Islamabad, Pakistan

---

## 📄 License

This project is open for reference and inspiration. Please avoid copying the content (name, bio, projects) directly — feel free to fork the structure and make it your own.
