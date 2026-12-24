---
name: avatar-skill
description: Builds or restyles a profile / avatar card page in this repo's house style (olive and plum colours, "Century Gothic", 24px rounded cards with a 4px border and a 6px ring outline, big round avatar with a plum border and a pale plum ring, 28px underlined headings, large pill buttons, a fading and zooming contact dialog, pill-shaped skill tags, optional dark theme through body.dark). Use it whenever the user asks to make, style, restyle or "update the styling" of a profile card, avatar card, about-me card, personal card, contact dialog or any lab page (index.html + style.css) that should look like the Lab07 exercises, even if they don't say "avatar" or name this skill. Also use it when they ask to apply "the same style as the other exercises" to a new page in this repo.
---

# Avatar card styling

This skill holds the house style of the course. Its look comes from `Lab05/04-dialog`: a narrow, centred profile card with a large round avatar, and a contact dialog that fades and zooms in over a blurred backdrop. The card markup comes from `Lab07/05-dom` (avatar, name, role, skill list, link). Use the skill so every new page looks like it belongs to the same course.

## Files in `assets/`

| File | What it is | How to use it |
|---|---|---|
| `style.css` | The complete shared stylesheet: colour variables, dark theme, cards, buttons, pills, forms, lists, the dialog and the profile card rules | Copy it unchanged as the page's `style.css`. It covers the classes used by the other lab exercises too, so it works for most pages without edits. |
| `index.html` | The profile card markup | Start from it when the page is new, then change the text, the title and the script tags. |
| `avatar.svg` | A neutral placeholder avatar (240×240) | Copy it next to `index.html` when the user has no picture of their own. |

Read `assets/style.css` before you add anything. A class you need may already be there.

## Workflow

1. **Look at the target page first.** Read its `index.html`, `style.css` and any `main.js`. Note every `id` and `class` the JavaScript selects or toggles (for example `#avatar`, `#github`, `.highlight`, `.pill`, `body.dark`).
2. **Restyle an existing page:** replace its `style.css` with `assets/style.css`. Leave the HTML alone unless the user asks you to change it. In lab exercises the markup and ids are what the student's `main.js` works on, so renaming or restructuring them breaks the exercise.
3. **New page:** copy all three assets, set `<title>` and the text, and add `<script src="main.js" defer></script>` only if the page has a script.
4. **Page-specific rules go at the end** of `style.css`, before the `@media (prefers-reduced-motion)` block, under a short comment such as `/* the profile card (Exercise 5) */`. Keep the shared part identical across exercises so they stay consistent and are easy to diff.
5. Tell the user what changed and anything you did not check, such as not having opened the page in a browser.

## Style rules

### Colours: always through variables

Every colour comes from a CSS variable in `:root`, and `body.dark` overrides the same names. A hard-coded hex value in a rule won't switch with the dark theme, so new rules must use the variables.

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#f3fbe3` | `#161b0e` | page background |
| `--surface` | `#ffffff` | `#222a16` | cards, fields, console |
| `--text` | `#2a082a` | `#f3fbe3` | body text |
| `--muted` | `#6b546b` | `#c9b3c9` | secondary text (role, hints, status) |
| `--heading` | `#764d76` | `#dcb8dc` | h1/h2, avatar border, focus outline, highlighted card ring |
| `--accent` | `#2c3912` | `#c3d891` | buttons, links |
| `--accent-hover` | `#475c1e` | `#d4e4ab` | button hover |
| `--on-accent` | `#ffffff` | `#1b230b` | text on accent buttons |
| `--border` | `#6b8e23` | `#8fb339` | card, pill and field borders |
| `--ring` | `#c3d891` | `#46571f` | outer ring (`outline`) of cards and the dialog, focus glow |
| `--avatar-ring` | `#c9adc9` | `#5a3d5a` | outer ring (`outline`) of the avatar |
| `--backdrop` | `rgb(27 36 48 / 0.4)` | `rgb(0 0 0 / 0.6)` | dialog backdrop behind the blur |
| `--line` | `#dde8c4` | `#3a4625` | dividers |
| `--tint` | `#eff5e0` | `#2c351c` | pill and hint backgrounds |
| `--good` / `--error` / `--error-bg` | green / red / pale red | lighter versions | states |

### Type and spacing

- Font: `"Century Gothic", "Avenir", "Futura", sans-serif`, `line-height: 1.5`.
- `h1` and `h2`: both 28px, `line-height: 1.2`, underlined, `--heading` colour. `h2` has no top margin.
- Page width: `.wrap` is `max-width: 640px`, centred, `padding: 40px 24px`.
- `box-sizing: border-box` on everything.

### Shapes

- **Cards** (`.card`): 24px padding, 24px radius, 2px `--border` border, shadow `0 12px 24px rgb(0 0 0 / 0.1)`.
- **Profile card** (`.card.profile`): `max-width: 360px`, centred with `margin: 0 auto`, padding `28px 24px 48px`, centred text, 4px border and an always-visible 6px `--ring` outline. Adding `.highlight` turns the outline `--heading` (plum) with a 0.3s transition. Lab05 has no highlight state; it is kept because adding a class is a DOM exercise step that must show a visible change.
- **Avatar** (`.avatar`): a circle (`border-radius: 50%`) with a 5px `--heading` border and a 6px `--avatar-ring` outline. Inside the profile card it is `width: 65%`, `height: auto`, `margin-top: 32px`. Keep the `width`/`height` attributes on the `<img>`: they give the aspect ratio so the layout doesn't jump while it loads.
- **Pills** (`.pill`, `.tag`): `border-radius: 999px`, 1px `--border` border, `--tint` background. Pills are opt-in: `.skills` items stay plain until a class is added, because adding that class is often a DOM exercise step and has to show a visible change.
- **Buttons** (`.btn`): 24px radius, normal weight, `--accent` fill, `--accent-hover` on hover. They measure 16px × 32px around the text: `14px 30px` of padding plus a 2px border in the accent colour, so `.btn-outline` (transparent with accent text) has the same size.
- **Dialog** (`dialog`): `width: min(90vw, 400px)`, padding `28px 24px`, centred text, `--surface` background, 4px `--border` border, 24px radius, 6px `--ring` outline, shadow `0 24px 48px rgb(0 0 0 / 0.3)`. The backdrop is `--backdrop` with `backdrop-filter: blur(4px)`. Its children have no margins except `12px` on top between siblings (`dialog > * + *`). It fades from `opacity: 0` and `scale: 0.9` over 0.3s, using `@starting-style` and `overlay`/`display` with `allow-discrete` so closing animates too.
- **Fields**: 12px radius, 2px border, focus = `--heading` border plus a 3px `--ring` glow.

### Profile card details

```css
.profile .avatar { width: 65%; height: auto; margin-top: 32px; }
.profile .name   { margin: 32px 0 0; }
.profile .role   { margin: 8px 0 0; }
.profile .skills { margin: 16px 0; }
.profile #github { font-weight: bold; }
```

The card markup order is avatar → `h1.name` → `p.role` → `ul.skills` → link. Keep it, because the spacing rules above assume it.

### Contact dialog (optional)

Add it only when the page asks for a contact or detail popup. The markup from Lab05 needs no JavaScript: the button opens the dialog through `commandfor`/`command`, and the form with `method="dialog"` closes it.

```html
<button class="btn" commandfor="contact" command="show-modal">Contact me</button>

<dialog id="contact">
  <h2>Contact me</h2>
  <p>Email: name@example.com</p>
  <form method="dialog"><button class="btn">Close</button></form>
</dialog>
```

Put the button inside the card, after the link, and the `<dialog>` after the card inside `<main>`.

### Accessibility

- Keep the `:focus-visible` outline (2px `--heading`, offset 3px) on links, buttons and fields.
- Keep the `prefers-reduced-motion` block at the very end so it switches off every transition, including the dialog's fade and zoom (it then opens and closes at once).
- Give the avatar a meaningful `alt` when it shows a real person. Use `alt=""` only for the decorative placeholder.

## Example

**User:** "update styling for this index page" (a profile card page with `#avatar`, `.name`, `.role`, `.skills`, `#github`)

**You:** read the page and its `main.js`, replace `style.css` with `assets/style.css` (which already ends with the profile card block), leave `index.html` untouched, then report: narrow card with olive border and green ring, large avatar with a plum border and pale plum ring, `.highlight` turns the ring plum, `.pill` turns skills into tags, and dark mode works if `body.dark` is added.
