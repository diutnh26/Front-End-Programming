# Front-End Programming

Lab practice repository for the Front-End Programming course. It keeps my lab work and in-class exercises as they develop over the course.

## Projects

| Folder | Description | Practices |
| --- | --- | --- |
| [Lab01](Lab01/) | Home page for Green Leaf Tea House: hero, tea list and visit information | Semantic HTML, CSS |
| [Lab01-Connected-Coffee](Lab01-Connected-Coffee/) | Home page for Connected Coffee: sticky header, hero and featured drinks | Semantic HTML, CSS |
| [Lab02](Lab02/) | Three-page Connected Coffee site: Home (hero, featured drinks), About (story timeline, guest feedback) and Contact (address, opening hours, embedded map, social links), sharing one header, footer and stylesheet | Semantic HTML, multi-page navigation, shared CSS |
| [Lab03](Lab03/) | Connected Coffee site extended from Lab02: Home adds a hero image and a full menu price table, About adds an introduction video, Contact adds a table reservation form that submits to a new Thank You page | HTML tables, video, HTML forms, built-in validation |
| [Lab04](Lab04/) | CSS Exercise 1: a personal profile card (avatar, title, short bio) that links to a project page | External and inline CSS, CSS basics |
| [Lab04-Excercise02](Lab04-Excercise02/) | CSS Exercise 2: a page with a nav menu, a skills list, a course table and a contact form, used to practise selectors | Type, class, ID, attribute, descendant and pseudo-class selectors |
| [Lab04-Excercise03](Lab04-Excercise03/) | CSS Exercise 3: four tests on which rule wins, plus fixing the styles of an "Open to internships" box | Specificity, source order, inheritance, debugging CSS |
| [Lab04-Excercise04](Lab04-Excercise04/) | CSS Exercise 4: one colour written four ways, a caption on a semi-transparent layer, nested em and rem sizes, a viewport-wide banner | hex, rgb(), hsl(), named colours, transparency, em, rem, vw, ch |
| [Lab04-Excercise05](Lab04-Excercise05/) | CSS Exercise 5: content-box and border-box side by side, collapsing margins, inline and block elements, a scrolling box | Box model, box-sizing, margin collapse, display, overflow |
| [Lab04-Excercise06](Lab04-Excercise06/) | CSS Exercise 6: a blog post styled for readability, with a web font, lists, a tip quote and related links | Typography, Google Fonts, line length, list styling |
| [Lab05](Lab05/) | CSS layout and advanced features: thirteen small exercises, listed in [Lab05 exercises](#lab05-exercises) | Flexbox, Grid, modern selectors, theming, transitions |
| [Lab06](Lab06/) | Three-page site for Hiệu sách Đèn Lồng, a second-hand bookshop (in Vietnamese): Home (banner, news, books of the month, guides, upcoming events), Books (new arrivals, buying and selling price table, FAQ) and Contact (message form, opening hours, reading-corner photo, map). The pages share a sticky top bar, a sticky sidebar menu and round "back to top" and "call" buttons. Target screenshots are in `targets/` | Grid page layout, Flexbox, CSS variables, `position: sticky` and `fixed`, `aspect-ratio`, `object-fit`, tables, `<details>`, form validation with `:user-invalid` |
| [Lab07](Lab07/) | JavaScript, from first steps to a small app: twelve exercises, listed in [Lab07 exercises](#lab07-exercises) | JavaScript basics, DOM, events, forms, `localStorage`, `fetch`, modules |
| [form-demo-class](form-demo-class/) | "Contact Us" form built in class | HTML forms, built-in validation |
| [form-excercise](form-excercise/) | Student information form (in Vietnamese) | HTML forms, input patterns, form layout |

## Lab05 exercises

All thirteen exercises are completed. None of them use JavaScript: every interaction is done with HTML and CSS.

| Exercise | Description | Practices |
| --- | --- | --- |
| [01-flexbox](Lab05/01-flexbox/) | Profile page with a header menu, centred buttons and skill pills | Flexbox, `justify-content`, `gap`, `flex-wrap` |
| [02-grid](Lab05/02-grid/) | Photo gallery with wide and tall photos | Grid, `repeat()`, `auto-fit`, `minmax()`, spanning cells |
| [03-faq](Lab05/03-faq/) | FAQ accordion that opens one question at a time | `<details>`, `::after`, `:is()`, `:has()`, `::details-content` |
| [04-dialog](Lab05/04-dialog/) | Profile card with a contact dialog | `<dialog>`, `::backdrop`, `min()`, `@starting-style` |
| [05-form](Lab05/05-form/) | Contact form with error messages and a custom checkbox | `:focus-within`, `:user-invalid`, `:has()`, CSS nesting |
| [06-theme](Lab05/06-theme/) | Profile card with a light and dark mode switch | CSS variables, `color-mix()`, `clamp()`, `light-dark()` |
| [07-effects](Lab05/07-effects/) | Photo gallery with hover effects and a hexagon photo | `aspect-ratio`, `filter`, transitions, `clip-path`, media queries |
| [08-bento](Lab05/08-bento/) | Profile laid out as bento tiles: about, skills, stats, a large photo and a full-width quote; two columns on small screens | `grid-auto-rows`, `span`, `grid-auto-flow: dense`, `object-fit` |
| [09-subgrid](Lab05/09-subgrid/) | Three project cards whose photos, titles, texts and buttons line up across cards | `grid-template-rows: subgrid`, `grid-row: span` |
| [10-container](Lab05/10-container/) | The same project card in a narrow sidebar and in the wide main area, switching to a side-by-side layout when it has room | `container-type`, `@container`, `cqi` units |
| [11-scroll](Lab05/11-scroll/) | Photo carousel that snaps, a reading progress bar and paragraphs that fade in as they scroll into view | `scroll-snap-type`, `animation-timeline: scroll()` and `view()`, `animation-range` |
| [12-flip](Lab05/12-flip/) | Contact card that flips over on hover or keyboard focus, with a pulsing badge | `perspective`, `transform-style: preserve-3d`, `backface-visibility`, `@keyframes` |
| [13-portfolio](Lab05/13-portfolio/) | One-page portfolio: header menu with a dark mode switch, about section, project cards, FAQ and contact dialog | Combines exercises 01–12; respects `prefers-reduced-motion` |

## Lab07 exercises

All twelve exercises are completed in plain JavaScript, without any library. Exercises 01–04 print their results both in the browser Console and in a box on the page.

| Exercise | Description | Practices |
| --- | --- | --- |
| [01-console](Lab07/01-console/) | First steps: printing values, variables and text | `console.log`, `const` and `let`, `typeof`, template literals, string methods |
| [02-conditions](Lab07/02-conditions/) | Calculations, comparisons, a grade and a student discount | Arithmetic, `==` and `===`, `if`/`else`, `&&` and `\|\|`, ternary operator |
| [03-functions](Lab07/03-functions/) | Greeting, price and VAT functions, a times table and a sum | Functions, default values, arrow functions, `for` and `while` loops |
| [04-arrays-objects](Lab07/04-arrays-objects/) | Working with a list of skills and a list of projects | Arrays, objects, `map`, `filter`, `reduce`, `find`, destructuring, spread, `sort` |
| [05-dom](Lab07/05-dom/) | Profile card filled in and styled by JavaScript | `querySelector`, `textContent`, `classList`, `style`, `setAttribute`, `innerHTML` |
| [06-events](Lab07/06-events/) | Like counter, bio character counter, dark mode button and help text that closes with Escape | `addEventListener`, `click`, `input` and `keydown` events, `classList.toggle` |
| [07-elements](Lab07/07-elements/) | Skill list drawn from an array: filter by level, add a skill, double-click to remove one | `createElement`, `append`, `data-*` attributes, `dataset` |
| [08-forms](Lab07/08-forms/) | Study group sign-up form with a message under each field and a summary | `submit`, `preventDefault`, `FormData`, `checkValidity`, `validationMessage` |
| [09-todo](Lab07/09-todo/) | To-do list that is still there after a page reload | `localStorage`, `JSON`, event delegation, `closest` and `matches` |
| [10-fetch](Lab07/10-fetch/) | Project cards loaded from a JSON file, with loading and error messages | `fetch`, promises, `async`/`await`, `try`/`catch`/`finally` |
| [11-modules](Lab07/11-modules/) | Three-question quiz with a score | `import` and `export`, classes, getters |
| [12-reading-list](Lab07/12-reading-list/) | Reading list: add books, change their status, filter and delete them | Combines data rendering, forms, `localStorage` and `fetch` |

## Course topics

- Semantic HTML
- CSS, Flexbox and Grid
- Responsive design
- JavaScript
- Bootstrap 5
- Deployment with Vercel

## Claude Code skill

[avatar-skill](.claude/skills/avatar-skill/) is a project skill for Claude Code. It holds the shared look of the Lab07 pages (stylesheet, profile card markup and placeholder avatar) so that new pages can be built in the same style.

## Getting started

The projects are static pages, so there is nothing to install or build.

1. Clone the repository:

   ```bash
   git clone https://github.com/diutnh26/Front-End-Programming.git
   cd Front-End-Programming
   ```

2. Open the `index.html` file of any project folder in your browser.

If you use VS Code, the Live Server extension reloads the page automatically as you edit.

Exercises 10, 11 and 12 of Lab07 load JSON files or JavaScript modules, which browsers block when a page is opened directly from disk. Open them through a local server such as Live Server.

Lab05 uses recent HTML and CSS features, so view it in an up-to-date browser such as Chrome or Edge.

## Project structure

```text
Front-End-Programming/
├── .claude/
│   └── skills/
│       └── avatar-skill/
├── Lab01/
│   ├── css/
│   ├── images/
│   └── index.html
├── Lab01-Connected-Coffee/
│   ├── CSS/
│   ├── images/
│   └── index.html
├── Lab02/
│   ├── css/
│   ├── images/
│   ├── about.html
│   ├── contact.html
│   └── index.html
├── Lab03/
│   ├── css/
│   ├── images/
│   ├── media/
│   ├── about.html
│   ├── contact.html
│   ├── index.html
│   └── thank-you.html
├── Lab04/
│   ├── css/
│   ├── images/
│   ├── index.html
│   └── project.html
├── Lab04-Excercise02/
│   ├── index.html
│   └── styles.css
├── Lab04-Excercise03/
│   ├── index.html
│   └── styles.css
├── Lab04-Excercise04/
│   ├── index.html
│   ├── style.css
│   └── workspace.jpg
├── Lab04-Excercise05/
│   ├── index.html
│   └── style.css
├── Lab04-Excercise06/
│   ├── index.html
│   └── style.css
├── Lab05/
│   ├── 01-flexbox/
│   ├── 02-grid/
│   ├── 03-faq/
│   ├── 04-dialog/
│   ├── 05-form/
│   ├── 06-theme/
│   ├── 07-effects/
│   ├── 08-bento/
│   ├── 09-subgrid/
│   ├── 10-container/
│   ├── 11-scroll/
│   ├── 12-flip/
│   └── 13-portfolio/
├── Lab06/
│   ├── css/
│   ├── images/
│   ├── targets/
│   ├── books.html
│   ├── content.txt
│   ├── index.html
│   └── visit.html
├── Lab07/
│   ├── 01-console/
│   ├── 02-conditions/
│   ├── 03-functions/
│   ├── 04-arrays-objects/
│   ├── 05-dom/
│   ├── 06-events/
│   ├── 07-elements/
│   ├── 08-forms/
│   ├── 09-todo/
│   ├── 10-fetch/
│   ├── 11-modules/
│   └── 12-reading-list/
├── form-demo-class/
│   ├── index.html
│   └── style.css
├── form-excercise/
│   ├── index.html
│   └── style.css
└── README.md
```
