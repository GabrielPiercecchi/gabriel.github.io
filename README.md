<div align="center">

<img src="assets/img/og-image.jpg" alt="Gabriel Piercecchi — Cybersecurity Consultant" width="100%">

# Gabriel Piercecchi — Personal Website

**Cybersecurity Consultant · Computer & Automation Engineer**

[![Website](https://img.shields.io/badge/Website-visit-000000?style=for-the-badge&logo=googlechrome&logoColor=white)](https://gabrielpiercecchi.github.io/gabriel.github.io/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gabriel-piercecchi-55945a357/)
[![CV](https://img.shields.io/badge/CV-download-555555?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](assets/pdf/Gabriel_Piercecchi_CV.pdf)
[![Claude Certified](https://img.shields.io/badge/Claude_Certified-Architect-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.credly.com/badges/0873cd7b-36d0-4024-8789-be06a8573d7d/public_url)
[![Claude Certified](https://img.shields.io/badge/Claude_Certified-Developer-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.credly.com/badges/01b20a84-bbf9-4b6b-b95c-b8be4e72db7d)
[![Claude Certified](https://img.shields.io/badge/Claude_Certified-Associate-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.credly.com/badges/2346c69f-88e6-441f-8cab-cc590b11cb9c)

</div>

---

## About

My personal portfolio website, hosted on **GitHub Pages**.
I'm a Cybersecurity Consultant at **Cluster Reply**, focused on Microsoft Security
and AI agents for security operations, with an MSc in Computer and Automation Engineering
from Università Politecnica delle Marche.

## What's on the site

| Section | Content |
| --- | --- |
| **About Me** | Short introduction, key milestones and CV download |
| **Work Experience** | Cluster Reply, PRADA Group and earlier experience |
| **Education** | MSc and BSc in Computer and Automation Engineering |
| **Projects** | Master's thesis, blockchain supply chain, backend and other university projects |
| **Certifications** | Claude Certified Architect – Professional, Claude Certified Developer – Professional and Claude Certified Associate – Foundations (Anthropic) |
| **Skills** | Same categories as the CV: Microsoft Security, AI & Agents, security tools, programming, data, development & tools |
| **Languages** | Italian (native), English B2, Spanish B1 — CEFR levels |
| **Contact** | Email, GitHub, LinkedIn and CV |

### Features

- 🌗 **Light / dark theme** — the visitor's choice is remembered
- 🧭 **Sidebar navigation** with active-section highlighting (scrollable top bar on mobile)
- 📄 **One-click CV download**
- 🔗 **Link previews** for LinkedIn, WhatsApp, Teams and X (Open Graph)
- 📱 **Responsive** layout for desktop, tablet and mobile
- 🛡️ **Animated favicon** — the shield mascot follows the mouse with its eyes, blinks, winks, smiles and looks around, and falls asleep ("z z") while you are on another tab

## Built with

- HTML5, CSS3 and vanilla JavaScript — no frameworks, no build step
- [W3.CSS](https://www.w3schools.com/w3css/) for layout
- [Font Awesome 4.7](https://fontawesome.com/v4/) icons and the [Montserrat](https://fonts.google.com/specimen/Montserrat) font

## Project structure

```
.
├── index.html                    # page structure and content
├── assets/
│   ├── css/
│   │   └── style.css             # all site styles (dark + light theme)
│   ├── js/
│   │   └── main.js               # footer year, active menu item, theme toggle, animated favicon
│   ├── icons/                    # shield mascot icon
│   │   ├── favicon.svg           # modern browsers
│   │   ├── favicon.ico           # older browsers
│   │   └── apple-touch-icon.png  # iPhone / iPad home screen
│   ├── img/
│   │   ├── avatar.jpg            # sidebar photo
│   │   ├── cover.webp            # home cover image
│   │   ├── og-image.jpg          # link preview (LinkedIn, WhatsApp...)
│   │   └── badges/               # certification badges (Credly)
│   └── pdf/
│       └── Gabriel_Piercecchi_CV.pdf
├── LICENSE
└── README.md
```

## Run locally

No build step needed: open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

To update the CV, replace `assets/pdf/Gabriel_Piercecchi_CV.pdf` keeping the same file name.

## License

Released under the [MIT License](LICENSE).
