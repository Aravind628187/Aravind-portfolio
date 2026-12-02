# Obsidian Intelligence 2.0

Aravind Kumar Chinthamanu — AI & ML Engineer | Software Engineer.

A React/Vite engineering portfolio with a refined black/yellow editorial design, verified case studies, an interactive algorithm lab, and a practical recruiter profile. The existing framework and EmailJS integration are preserved. No new runtime dependencies were added.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Verification and production preview:

```sh
npm run lint
npm test
npm run build
npm run preview
```

## Implemented experience

- Refined contrast, larger supporting text, differentiated section surfaces, editorial typography, reduced vertical repetition, and an optimized genuine monochrome portrait with a pointer-responsive architectural frame.
- One Canvas 2D animation clock coordinates layered particles, ambient illumination, section intensity, cursor trailing, magnetic buttons, and background interaction waves. Reduced-motion settings, tab visibility, touch input, and adaptive particle quality are respected.
- Contextual default, button, link, external-link, VIEW, and DRAG cursor states; click compression/ripple; native text-field and text-selection cursors.
- Compact sticky navigation, section indicators, scroll progress, mobile secondary actions, and an ambient-motion toggle.
- Global fuzzy command palette with Cmd+K / Ctrl+K, categorized results, arrow keys, Home/End, Enter, Escape, native modal focus containment, and focus restoration.
- Split Engineering Expertise Explorer with nine categories, monochrome icons, keyboard navigation, and technology-to-project references. Unsupported cloud providers and tools are not added simply to fill a category.
- Six shareable project case studies, accessible interactive architecture diagrams, documentation links, overview, features, contributions, engineering decisions, design constraints, screenshot/architecture presentation, and available demos. Browser back navigation is preserved.
- Lazy-loaded Intelligence Lab with actual K-means (Lloyd iterations, farthest-first seeds, inertia), ordinary least squares regression (slope, intercept, training R²/RMSE, residuals), and two-document smoothed TF-IDF cosine similarity. Sample data is explicitly labeled. Numeric point entry, click-to-add, dragging, generated samples, reset, and an accessible sample-data table with point removal are functional.
- “Ask Aravind’s Portfolio” uses local knowledge search and FAQs, citations, suggested questions, loading/error states, and unsupported-question fallback. It is explicitly labeled as local search, not a live LLM. Questions stay on the device and are not persisted.
- Developer Activity uses public GitHub repository data with one-hour browser caching, request cancellation/timeouts, pagination, rate-limit handling, and a dated verified snapshot fallback. Repository primary languages are not presented as proficiency. No fictional contribution graph is generated.
- A shareable recruiter brief with top skills, three selected projects, education, honest project-led experience, availability, contacts, resume access, and print styling.
- Filterable credential archive with original certificate previews, issuing organizations, known dates, verification links, fullscreen native dialog, and previous/next keyboard controls.
- Resume routes and selector with a real PDF preview, mobile-safe original PDF link, and direct download for the available resume. Missing role-specific PDFs are marked unavailable.
- Email, case-study, and recruiter-profile copy actions with accessible status feedback. The original contact service/template and field names remain intact, with trimmed-input validation, disabled/loading state, retryable failure, and success only after EmailJS resolves.
- Custom 404 view, optimized original portrait, branded raster/vector social preview, favicon, and social metadata.

## Shareable URLs

Hash routing works with an ordinary static Vite deployment and does not require server rewrite rules:

- `/#/projects/biforge`
- `/#/projects/support-copilot`
- `/#/projects/hub-cars`
- `/#/projects/resume-analyzer`
- `/#/projects/leadflow-pro`
- `/#/projects/orbit-erp-crm`
- `/#/recruiter`
- `/#/resume/ai-ml`, `/#/resume/software`, `/#/resume/current`

Unknown application routes show the branded 404 view. Hash routes are client-side shareable links; they are not separate server-rendered pages with individual social metadata.

## Modified and added files

| Files | Purpose |
| --- | --- |
| `src/App.jsx` | Routing, navigation, shortcuts, modal orchestration, notifications |
| `src/components/PortfolioSections.jsx` | Hero, profile, work, lazy lab boundary, journey, footer |
| `src/components/ExpertiseExplorer.jsx` | Interactive category and technology directory |
| `src/components/Architecture.jsx`, `ProjectCaseStudy.jsx` | Verified system diagrams and case-study routes |
| `src/components/CommandPalette.jsx`, `PortfolioAssistant.jsx` | Search and grounded local assistant |
| `src/components/IntelligenceLab.jsx` | Three working interactive experiments |
| `src/components/DeveloperActivity.jsx` | Public API loading, cache, and fallback UI |
| `src/components/RecruiterView.jsx`, `ResumeExperience.jsx` | Recruiter and resume experiences |
| `src/components/CredentialArchive.jsx` | Filtered gallery and keyboard-accessible viewer |
| `src/components/Contact.jsx` | Existing EmailJS integration, validation, copy action |
| `src/components/InteractiveEnvironment.jsx` and `.css` | Background depth, waves, contextual cursor |
| `src/lib/algorithms.js`, `search.js`, `knowledge.js`, `navigation.js` | Calculation, retrieval, navigation, and clipboard utilities |
| `src/data.js` | Central verified profile, projects, architecture, resume availability |
| `src/index.css`, `src/Evolution.css` | Design tokens, responsive styling, motion, print layout |
| `public/github-snapshot.json` | Sanitized, verified public GitHub response captured December 2, 2026 |
| `public/aravind-portrait.jpg` | Optimized derivative of the genuine original portrait |
| `public/social-preview.svg`, `public/social-preview.png`, `index.html` | Branded sharing image and metadata |
| `tests/algorithms.test.js`, `tests/search.test.js`, `package.json` | Dependency-free Node test suite and test command |
| `README.md` | Implementation report and operating instructions |

Existing genuine project images, certificates, `/resume.pdf`, `/stats.json`, and the statistics refresh workflow are preserved.

## Verification

- `npm run lint`: passes.
- `npm test`: 9 tests pass, covering cluster assignment/means/inertia/convergence, invalid cluster inputs, regression coefficients and degeneracies, cosine similarity/symmetry/Unicode/empty inputs, and command matching.
- `npm run build`: passes. Main JavaScript is approximately 97 KB gzip. The lab, knowledge retrieval, project detail, and recruiter view are separate lazy chunks. No Lighthouse score is claimed.
- Chrome layout review at 375, 390, 768, 1024, 1440, and 1920 px: no horizontal overflow; navigation stays within viewport bounds. Desktop and mobile screenshots were inspected and refined.
- Browser checks cover both command shortcuts, fuzzy/empty results, Enter selection, Escape, focus restoration, all six project routes, architecture component selection, browser back, custom 404, expertise keyboard navigation, and technology references.
- UI calculations verified for clustering/convergence, numeric point entry, recalculation, regression/residual display, invalid datasets, and identical/disjoint text similarity. Actual point dragging and button/external/VIEW/DRAG cursor states were also verified. Native text fields retain their cursor.
- Local assistant verified for project answers, citations, unsupported-question fallback, and dismissal.
- Credential filtering and arrow-key viewing, resume preview/download response, all three resume routes, missing-file labels, mobile recruiter navigation, skip-link behavior, and reduced-motion cursor suppression checked.
- GitHub HTTP 403 rate-limit response intercepted locally: dated snapshot remained visible. A fresh cache skipped the live API.
- Contact invalid-input behavior and intercepted HTTP 500 response checked: no email sent; failure feedback and retry availability worked. Real end-to-end inbox delivery remains unverified.
- Email/case-study/recruiter clipboard actions verified in Chrome. All rendered images decoded; original resume/certificate and sharing-image URLs returned HTTP 200.
- Recruiter profile exported to a two-page PDF; print layout hides navigation, background, cursor, dialogs, and controls.
- No uncaught browser runtime exceptions during the completed functional checks.

## Evidence, missing assets, and limitations

- The only supplied resume is `public/resume.pdf`, inspected with PDFKit. It is a genuine general engineering resume. The requested latest AI/ML and Software Engineer editions remain missing:
  - `public/resumes/aravind-ai-ml-engineer.pdf`
  - `public/resumes/aravind-software-engineer.pdf`
- To activate new resume editions after adding the genuine PDFs, update `resumeOptions` in `src/data.js` with their file paths and availability. Do not replace them with invented resume content.
- Genuine application screenshots remain missing for Support Copilot and Orbit ERP + CRM. Their current presentation is explicitly a documentation-based architecture, not a fabricated screenshot. Suggested destinations: `src/assets/support-copilot.jpg` and `src/assets/orbit-erp-crm.jpg`.
- No screen recording was attached to this request; review used the existing site, source, assets, and rendered screenshots.
- No verified SAMANVI repository or assets were present in the inspected data. It is not invented or listed.
- Public READMEs were inspected for BIForge (`enterprise-ai-bi-platform`), Support Copilot, HUB Cars, AI Resume Analyzer Pro, LeadFlow Pro, Orbit ERP + CRM, and digit recognition. Project architecture and design notes summarize those documents. They do not imply measured outcomes or invented incident histories. BIForge follows the current FastAPI repository documentation rather than the older Flask implementation in the resume.
- The available resume contains no employment entries; the journey and recruiter view disclose project-led experience without invented employers, roles, or dates. Education is Parul University, CSE (AI & ML), 2023–2027; no CGPA is invented.
- LeetCode's public API confirmed 128 solved problems on December 2, 2026. The existing dated snapshot remains visible with a resume-supported 100+ fallback. HackerRank is linked without an unsupported problem total.
- TensorFlow/PyTorch, RAG, OCR/OpenCV, AWS, and other unverified intended technologies remain omitted. The CNN/digit-recognition project supports the deep-learning and computer-vision entries.
- Certificate originals and original project colors are preserved. HP's original misnamed `.png` actually contained a PDF; the corrected PDF copy and genuine PDF-rendered thumbnails remain in use.
- GitHub is an external public API and may be unavailable or rate-limited. Snapshot and cache status are visible. Contribution counts are not inferred from repository update dates.
- TF-IDF is lexical similarity, not semantic understanding. Regression metrics are training-sample metrics. K-means is a local optimum sensitive to data scaling and cluster choice.
- Browser clipboard support requires a secure context and permission; failures provide a manual-copy message. PDF embedding varies on mobile; the original-PDF/new-tab and download links remain available.
- The social preview asset is ready. Set `og:image` to the approved production absolute URL when deploying; no production origin is fabricated for this local rebuild.

## Environment and integrations

No new environment variables are required. The assistant and ML experiments run locally. GitHub uses its unauthenticated public API. EmailJS retains the existing public browser configuration; its service/template must remain active and allow the site origin. No private key or server-side LLM credential is placed in frontend code. No live LLM endpoint is configured or claimed.

Local development does not push or deploy automatically. Repository publication requires explicit authorization.
