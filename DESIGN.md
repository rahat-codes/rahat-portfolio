# Bilingual portfolio design notes

Firecrawl captured the public site on 21 December 2026. The review used fresh rendered HTML, branding, image references and browser screenshots. Desktop captures included 1080 × 650 and 1280 × 800. Mobile captures included 390 × 782. The browser screenshots were inspected during the session. No third-party screenshots are required to run the portfolio.

## Reference observations

- [Home](https://arif-hasan.vercel.app/) uses a black viewport, white type, a centrally lit halftone robot, uppercase navigation and a cream contact button. Rendered classes place desktop content 40px from the edges and mobile content 24px from the edges. The clock uses 10px monospaced text. The role uses 12px blue text with 0.3em tracking. The button background is #ece7df. Branding identifies Geist, Geist Mono and Relidux. The reference mark appears at /arif-logo.svg and /arif-logo.png.
- [About](https://arif-hasan.vercel.app/about) pins the portrait for a scroll reveal. Education leads into the career timeline, skills and contact. The career SVG uses #3b82f6 strokes with rounded ends. The desktop capture shows alternating near-black cards, approximately 40% wide, linked by bright moving dots. A skills list appears on narrower screens. The wide layout uses a canvas with six clusters. The contact section has a blue @ sign and a moving text strip.
- [Projects](https://arif-hasan.vercel.app/projects) uses 30vh top space, 40vh rows and a stationary preview over a rotating geometric form. A mobile capture shows vertically stacked cards with outbound actions. [Project detail](https://arif-hasan.vercel.app/projects/lead-unity) opens with a full-height condensed title followed by artwork, a two-column overview and project media.
- [Achievements](https://arif-hasan.vercel.app/achievements) uses a pannable four-column board. Desktop cells are 300px wide with 96px gaps. Activating an entry opens an enlarged view with a blurred backdrop.

## Local implementation

Open index.html directly or serve the files together. Korean is the default language. The language toggle stores the visitor’s selection locally. Hash navigation supports direct access to #career, #projects, #achievements, #contact and #research. Each project uses #project-1 through #project-4.

The résumé supplies the portrait and all biography and work content. The DOB and university marks come from local project assets. The robot geometry, RH monogram, technical diagrams and award summaries are local substitutes. No certificate scans, original project screenshots, private CMS or proprietary fonts were available for this build. System fonts, animation timing, 3D geometry and shading are approximations. Motion respects the reduced-motion preference.
