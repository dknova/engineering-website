# Engineering Institute: website

A responsive, fully static multi-page website for an engineering institute. The hero uses an animated SVG blueprint of a gear train, and the Campus life page shows six looping videos with poster images. Everything is plain CSS and JavaScript.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

(Scripts are ES modules, so open the site through the dev server, not by double-clicking index.html.)

## Pages

`index.html` (home), `about.html` (Institute), `vision-mission.html`, `directors-message.html`, `rankings.html`, `departments.html` (plus one page per department: `computer-science.html`, `ai-data-science.html`, `electronics-communication.html`, `electrical-electronics.html`, `mechanical-engineering.html`, `civil-engineering.html`), `research.html` (with a Research dropdown: `research-highlights.html`, `latest-news.html`, `resources.html`, `useful-links.html`, `faculty-login.html`), `admissions.html` (with an Admissions dropdown: `notices-updates.html`, `degree-programs.html`), `placements.html` (with a Placements dropdown: `placement-statistics.html`, `our-recruiters.html`, `training-internships.html`, `alumni-stories.html`, `placement-cell.html`), `academics.html` (with an Academics dropdown: `academic-calendar.html`, `academic-divisions.html`, `course-structure.html`, `syllabus.html`), `campus-life.html`, `contact.html`. The nav has About and Departments dropdowns (Institute, Vision & Mission, Director's Message, Rankings). Each page repeats the same nav, footer and scripts, so edit the nav/footer on every page when you change them. `vite.config.js` lists all pages for the production build.

## Project structure

```
college-website/
├── site-preview.html               Open this: whole site in one file, works offline (no server needed)
│
├── index.html                      Home
├── about.html  vision-mission.html  directors-message.html  rankings.html
├── departments.html                + computer-science, ai-data-science, electronics-communication,
│                                     electrical-electronics, mechanical-engineering, civil-engineering
├── research.html                   + research-highlights, latest-news, resources, useful-links, faculty-login
├── admissions.html                 + notices-updates, degree-programs
├── placements.html                 + placement-statistics, our-recruiters, training-internships,
│                                     alumni-stories, placement-cell
├── campus-life.html  contact.html
│
├── css/        fonts.css  global.css (design tokens)  style.css  responsive.css  engineering.css
├── js/         main.js  nav.js  events.js  forms.js  useful-links.js (search + role tabs)  notices.js (countdown, filters)  degree.js (program tabs)  alumni.js (story switcher)
├── assets/     fonts/ (DM Sans, Fraunces)   video/ (14 mp4 + poster images)
├── vite.config.js  package.json  package-lock.json  .gitignore
└── README.md
```

Pages stay in the project root on purpose: every page links to the others with plain relative
links and `vite.config.js` lists them by name, so moving them into folders would mean rewriting both.

## Sections

Hero, manifesto, About (stats, pillars, approvals), Departments (6), Programs and eligibility (table + scholarships), Research (4 centres, stats, labs), Admissions (4-step timeline), Placements (stats, services, sectors, alumni stories), Campus life (events, facilities, clubs), FAQ, Admissions enquiry form, Visit, Footer.

## Replace the sample content

All names, numbers, dates, approvals (AICTE / NBA / NAAC / ISO), alumni quotes and contact details are **sample placeholders**. The Director's Message (name, photo placeholder, letter) and the Rankings page (every rank, grade and award) are also placeholders. Search the `.html` pages for: `Meridian`, `meridian.example`, `Knowledge Park`, `+00 0000`, and the `SAMPLE CONTENT` comment. Change the enquiry address in `js/forms.js` (`TO`).

## Files

- `css/global.css` design tokens (colours, type, radii), `css/style.css` base sections, `css/responsive.css` breakpoints, `css/engineering.css` new sections and hero art
- `js/main.js` scroll animations, count-up numbers, admissions timeline; `nav.js` mobile menu; `events.js` events accordion; `forms.js` enquiry form + footer year
- `assets/fonts` DM Sans and Fraunces (bundled, works offline)


## Useful links page

`useful-links.html` has nine sections, each with its own layout: most-used tiles, links by role (tabs),
funding rows, regulator tiles, learning cards, a database table, publishing tools, a standards list and
a dark band of open tools. The search box filters every link as you type. The styles are at the end of
`css/engineering.css` (classes starting `ul-`) and the behaviour is in `js/useful-links.js`.
Verify each external URL before launch.

## Notices & updates page

`notices-updates.html` shows a countdown banner to the next key date, a searchable timeline of notices
grouped by month with category filters, and a sticky important-dates sidebar that marks past dates and the
next one. Update the `data-date` on the banner and the `data-d` dates in the sidebar each intake.
Styles: classes starting `nt-` in `css/engineering.css`. Behaviour: `js/notices.js`.

## Degree programs page

`degree-programs.html` has a program switcher (B.Tech, lateral entry, M.Tech, Ph.D) laid out as an entry pathway,
a detail panel for each with duration, intake, eligibility and selection, an intake-by-branch bar chart under
B.Tech, M.Tech specialisation chips, branch cards and a comparison table. Styles: classes starting `dg-` in
`css/engineering.css`. Behaviour: `js/degree.js`. The bar widths are set inline (`--w`) from each branch intake;
update them when intakes change.

## Placements sub-pages

`our-recruiters.html` (sector treemap sized by company count, roles, drive steps), `training-internships.html`
(year-by-year roadmap, programme checklist, internship duration bars, 68% offer ring), `alumni-stories.html`
(clickable story spotlight and alumni numbers) and `placement-cell.html` (hire banner, team cards, recruiter steps).
Styles: classes starting `pl-` in `css/engineering.css`. Behaviour: `js/alumni.js`.


## Deploy

The site is static. Build once, then upload `dist/` anywhere.

```bash
npm install
npm run build        # creates dist/ with all 34 pages
npm run preview      # check the build locally
```

- **Vercel:** import the repo (settings come from `vercel.json`), or run `npx vercel --prod`.
- **Netlify:** import the repo (settings come from `netlify.toml`), or drag `dist/` onto app.netlify.com/drop.
- **GitHub Pages / S3 / any host:** upload the contents of `dist/`.

`site-preview.html` is only for previewing; it is not needed in production.

## Latest page updates

- **Alumni stories:** a pinned featured card that cycles through six stories on scroll (each with its own colour), a department filter and story cards. Styles `as-*`, behaviour in `js/alumni.js`.
- **Placement cell:** employer banner, team cards, four-step recruiter timeline and closing call to action. Styles `pc-*`.
