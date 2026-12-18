# PathFinder

A career interest quiz and career explorer for teenagers. Built as a web development capstone project with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Pages
- `index.html` Home: what PathFinder is and how it works
- `quiz.html` 8-question career interest quiz with scored results
- `careers.html` Career explorer with area filter and search
- `contact.html` Contact form with validation

## Requirements covered
- 4 linked pages with the same navigation bar on each
- Semantic HTML: `header`, `nav`, `main`, `section`, `aside`, `footer`
- Every `<img>` has descriptive `alt` text
- Labelled forms (contact form and quiz fieldsets)
- Separate stylesheet: `css/styles.css`
- Layout with Flexbox (header, nav, buttons) and Grid (hero, cards, forms)
- Responsive, mobile-first, tested down to 360px wide
- JavaScript features: mobile menu toggle, theme switch (saved in the browser), form validation, quiz scoring, content filtering and search

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Edit the content
- Quiz questions, career areas and careers live in `js/data.js`.
- The contact form shows a confirmation only. To receive real messages, point the form at a service such as Formspree or Netlify Forms.

## Structure
```
index.html  quiz.html  careers.html  contact.html
css/styles.css
js/main.js  data.js  quiz.js  careers.js  contact.js
images/*.svg
```
