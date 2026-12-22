# mrrajamiaraj.github.io

[![Check](https://github.com/mrrajamiaraj/mrrajamiaraj.github.io/actions/workflows/check.yml/badge.svg)](https://github.com/mrrajamiaraj/mrrajamiaraj.github.io/actions/workflows/check.yml)

The source of [my portfolio](https://mrrajamiaraj.github.io). It is plain HTML, CSS and JavaScript with no framework, build step or tracking.

The panel at the top is a working model of page replacement: pick a rule and watch which pages memory keeps. The same idea fills a whole Android app in [PageFlow](https://github.com/mrrajamiaraj/Android-Memory-Simulator).

## Run it

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080>.

## Files

| File | Purpose |
|---|---|
| `index.html` | All the text |
| `style.css` | Layout, and the light and dark colours at the top |
| `paging.js` | The page replacement rules, with tests in `tests/` |
| `main.js` | Demo drawing, theme button and small-screen menu |
| `theme.js` | Applies a saved theme before the page appears |
| `og.jpg` | Picture shown when the link is shared |

GitHub Pages publishes every push to `main`. The activity card comes from the `output` branch of [my profile repository](https://github.com/mrrajamiaraj/mrrajamiaraj) and updates daily.

## Tests

```bash
npm test
```

CI also checks the HTML. The page works without JavaScript, by keyboard, and with reduced motion.

Fonts: Bricolage Grotesque and Hanken Grotesk, under the [SIL Open Font License](fonts/LICENSE.txt).
