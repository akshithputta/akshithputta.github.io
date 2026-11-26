# akshithputta.github.io

Personal academic website of Akshith Reddy Putta, built with Jekyll and served by GitHub Pages.
The look follows the [al-folio](https://github.com/alshedivat/al-folio) theme, reimplemented with
plain Jekyll so GitHub Pages can build it directly (no Actions workflow needed).

## Editing

| What                  | Where                                                         |
| --------------------- | ------------------------------------------------------------- |
| Bio / research areas  | `index.md`                                                    |
| News                  | `_data/news.yml`                                              |
| Publications          | `_data/publications.yml` (`selected: true` → home page)       |
| CV                    | `cv-source/cv.tex` → compile → `assets/pdf/cv.pdf`            |
| Name, email, socials  | `_config.yml`                                                 |
| Headshot              | `assets/img/headshot.jpg` (4:5 portrait)                      |
| Colors / layout       | `assets/css/main.css`                                         |

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
