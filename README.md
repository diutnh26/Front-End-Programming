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
| [form-demo-class](form-demo-class/) | "Contact Us" form built in class | HTML forms, built-in validation |
| [form-excercise](form-excercise/) | Student information form (in Vietnamese) | HTML forms, input patterns, form layout |

## Lab05 exercises

Exercises 1–7 are completed. Exercises 8–13 currently contain the starter files (HTML and base styles), with the techniques listed for them still to be added.

| Exercise | Description | Practices | Status |
| --- | --- | --- | --- |
| [01-flexbox](Lab05/01-flexbox/) | Profile page with a header menu, centred buttons and skill pills | Flexbox, `justify-content`, `gap`, `flex-wrap` | Done |
| [02-grid](Lab05/02-grid/) | Photo gallery with wide and tall photos | Grid, `repeat()`, `auto-fit`, `minmax()`, spanning cells | Done |
| [03-faq](Lab05/03-faq/) | FAQ accordion that opens one question at a time | `<details>`, `::after`, `:is()`, `:has()`, `::details-content` | Done |
| [04-dialog](Lab05/04-dialog/) | Profile card with a contact dialog, no JavaScript | `<dialog>`, `::backdrop`, `min()`, `@starting-style` | Done |
| [05-form](Lab05/05-form/) | Contact form with error messages and a custom checkbox | `:focus-within`, `:user-invalid`, `:has()`, CSS nesting | Done |
| [06-theme](Lab05/06-theme/) | Profile card with a light and dark mode switch, no JavaScript | CSS variables, `color-mix()`, `clamp()`, `light-dark()` | Done |
| [07-effects](Lab05/07-effects/) | Photo gallery with hover effects and a hexagon photo | `aspect-ratio`, `filter`, transitions, `clip-path`, media queries | Done |
| [08-bento](Lab05/08-bento/) | Profile laid out as bento tiles | Grid with fixed rows, big and wide tiles | Starter |
| [09-subgrid](Lab05/09-subgrid/) | Project cards with aligned content | `subgrid` | Starter |
| [10-container](Lab05/10-container/) | A project card in a sidebar and in the main area | Container queries | Starter |
| [11-scroll](Lab05/11-scroll/) | Photo carousel, reading progress bar and paragraphs that reveal | Scroll snap, scroll-driven animations | Starter |
| [12-flip](Lab05/12-flip/) | Contact card that flips over | 3D transforms, `@keyframes` | Starter |
| [13-portfolio](Lab05/13-portfolio/) | One-page portfolio with about, projects, FAQ and contact dialog | Combining the layouts and features above | Starter |

## Course topics

- Semantic HTML
- CSS, Flexbox and Grid
- Responsive design
- JavaScript
- Bootstrap 5
- Deployment with Vercel

## Getting started

The projects are static pages, so there is nothing to install or build.

1. Clone the repository:

   ```bash
   git clone https://github.com/diutnh26/Front-End-Programming.git
   cd Front-End-Programming
   ```

2. Open the `index.html` file of any project folder in your browser.

If you use VS Code, the Live Server extension reloads the page automatically as you edit.

Lab05 uses recent HTML and CSS features, so view it in an up-to-date browser such as Chrome or Edge.

## Project structure

```text
Front-End-Programming/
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
├── form-demo-class/
│   ├── index.html
│   └── style.css
├── form-excercise/
│   ├── index.html
│   └── style.css
└── README.md
```
