# 🌐 phamquanghuy-data12.github.io

Personal portfolio website of **Pham Quang Huy**, Data Analyst · Power BI Developer.

**Live:** https://phamquanghuy-data12.github.io

## Features
- Interactive **particle-network background** (canvas, reacts to the cursor) with drifting aurora gradients
- Typing headline, count-up stats, scroll-reveal animations, glass cards
- Case-study pages with the **live Power BI report embedded** (Publish to Web)
- Fully responsive, respects `prefers-reduced-motion`, zero build step (plain HTML/CSS/JS)

## Update your info
Edit the `CONFIG` object at the top of [`assets/js/main.js`](assets/js/main.js):

```js
const CONFIG = {
  linkedin: "https://www.linkedin.com/in/your-profile/",
  email: "you@gmail.com",
  resume: "assets/Pham_Quang_Huy_Resume.pdf",
};
```
Empty values are hidden automatically. To add a photo, upload `avatar.jpg` to `assets/img/` and swap the placeholder in `index.html`. Charts are served from the project repo via jsDelivr.

## Structure
```
index.html                         # Home: hero, about, skills, projects, experience, contact
projects/customer-segmentation.html # Case study: RFM × Pareto
assets/css/style.css
assets/js/main.js

```
