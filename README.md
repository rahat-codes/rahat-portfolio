# Rahat Md Mahadi Hasan

A Korean and English static portfolio for [rahat-md.vercel.app](https://rahat-md.vercel.app). The robot, portrait reveal, project carousel, career circuit and draggable achievements board use the supplied portfolio assets.

## Hosting

1. Extract the ZIP. The root contains `index.html`.
2. Upload the extracted contents together to your static host. If importing into Vercel, use the **Other** framework preset, leave the build command empty and serve the project root. No packages, credentials, environment variables or server functions are needed.
3. Visit the home page and `/lab/`, switch languages and test each CV download. To preview locally, run `python3 -m http.server 3000` in this folder and visit `http://localhost:3000/`.

Before publishing, review the original `LICENSE`. It names Arif Hasan and requires prior written permission for reuse and publication of the covered material. Confirm you have the necessary rights. The notice is included unchanged.

The existing public phone and email remain on the contact screen. The CVs use only email for direct contact. The two CVs and social image metadata refer to `rahat-md.vercel.app`. If the domain changes, replace the address in the HTML files and export the two CVs again.

## Sharing links

Korean remains the default. The language switch remembers a visitor’s choice. Append `?lang=en` or `?lang=ko` to choose the initial language for a specific link.

- `/research/?lang=en` opens the paper summary and interactive audit.
- `/lab/` collects the eight demonstrations.
- `/projects/`, `/about/`, `/community/`, `/career/`, `/achievements/` and `/contact/` open the corresponding sections.
- The project paths are `/projects/dob-attendance/`, `/projects/campus-ar/`, `/projects/chicken-disease-classification/`, `/projects/smart-desk/`, `/projects/receipt-scanner/`, `/projects/machine-vision/`, `/projects/moto-travel/` and `/projects/taskflow/`.
- Original hash links such as `/#project-2` still work. Links such as `/?lang=en#demo-2` jump directly to a demonstration.

## Editing the site

- `portfolio.js` holds the biography, navigation, career, credentials and contact details. Each `t(ko, en)` pair contains Korean first and English second.
- `portrait.png` is the background-removed studio portrait. The About page keeps the scroll dissolve. `award-2026-58.png` previews the supplied certificate. The unmodified PDF is `award-2026-58.pdf`. The card and the research page use the fall conference and October 30, 2026 date printed in the document.
- `work.js` registers all eight projects. `campus.js`, `experiments.js` and `receipt.js` supply the first five demos. `vision.js` includes the two recorded CIFAR-10 runs from the team repository. `moto.js` adapts the riding game for keyboard and touch. `tasks.js` runs a sample workshop list in memory until the demo is closed, reloaded or reset.
- The browser demos run locally, without a camera, member records, model calls or uploads.
- `research.js` holds the study and the counts from its statistical audit. The 28 dots show aggregate comparisons. They do not identify individual models.
- `style.css`, `motion.css` and `portfolio.css` control the layout. Project demos also have matching CSS files. The receipt demo uses `portfolio.css`.
- `cv/` holds editable print layouts. Print each in Chromium as A4 with no extra margins or browser headers, scale 100%, and backgrounds enabled. Save to the matching `rahat-cv-en.pdf` or `rahat-cv-ko.pdf` at the root.
- The directory entry pages share all scripts, PDFs, CSS and assets. Each contains static metadata, a relative base and a page key. When changing the HTML head or script list, update these entry pages too.

## Content references

The original portfolio supplied the personal details, awards and contact information. Project descriptions draw on the linked repositories and the club’s own event report.

- [Profile](https://github.com/rahat-codes) and [languages](https://github.com/rahat-codes/rahat.me/blob/main/src/data/seed/profile.ts)
- [Vehicle classification audit](https://github.com/rahat-codes/automotive-classification-reproducible-project/blob/main/STATISTICAL_AUDIT.md)
- [Den of Builders at TU FESTA](https://www.linkedin.com/posts/den-of-builders_denofbuilders-dob-tufesta2026-activity-7537403530069016576-Twrx)
- [DOB Hub](https://dob-hub.vercel.app/) and [source](https://github.com/rahat-codes/dob-attendance-participation-hub)
- [CampusAR](https://github.com/rahat-codes/campusar)
- [VGG16 prototype](https://github.com/rahat-codes/Chicken-Disease-Classification-Project)
- [Adaptive smart desk](https://github.com/rahat-codes/Adaptive-Smart-Desk-Environment-System)
- [Receipt scanner](https://github.com/rahat-codes/receipt-scanner)

- [Machine Vision and CIFAR-10 training histories](https://github.com/rahat-codes/Machine-Vision-Project)
- [Moto Travel](https://github.com/rahat-codes/moto-travel)
- [TaskFlow](https://github.com/rahat-codes/taskflow)
