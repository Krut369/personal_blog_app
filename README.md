# Krutarth • Portfolio Blog (HTML + Tailwind + JS)

A professional, modular, static portfolio blog showcasing projects across Web, Mobile, Cloud, and Data.

## Run
- Use a static server:
  - Node: `npx serve .` or `npx http-server .`
  - Python: `python -m http.server`
- Open the URL printed in the console.

Note: Open via a local server to allow `fetch()` for JSON.

## Structure
```
assets/
  css/app.css
  js/
    app.js
    router.js
    store.js
    api.js
    utils/
      dom.js
      date.js
    components/
      navbar.js
      footer.js
      postCard.js
      postList.js
    views/
      home.js
      posts.js
      post.js
      about.js
      contact.js
data/
  posts.json
  authors.json
  categories.json
index.html
README.md
```

## Features
- Tailwind (CDN) + typography plugin
- Hash-based routing, animated UI, glassmorphism
- Search, tag/category filters
- Modular ES modules 