# Aysh Khan · portfolio

Personal portfolio of **Muhammad Aysh Khan**, software and AI developer in Hull.

A static site with no build step and no framework: plain HTML, CSS and JavaScript.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Short introduction, four selected projects, what I am working on now |
| `projects.html` | Every project as a picture and one line, with filters |
| `project.html?p=<id>` | One page per project: picture or live demo, problem, build and result, with the full story one tap away |
| `lab.html` | Adam, the instinct driven creature, and the Q learning lab |
| `about.html` | Career timeline chart, skills chart, languages and awards |
| `contact.html` | Email, LinkedIn and GitHub |

## Files

```
assets/data.js      ALL CONTENT: projects, experience, education, skills
assets/site.js      shared behaviour and the renderer for each page
assets/site.css     all styles (light and dark theme)
assets/art.js       the infographic for each project
assets/widgets.js   live demos on project pages (charts, encryption, etc.)
assets/sim.js       Adam simulation (Lab page)
assets/qlab.js      Q learning lab (Lab page)
```

To update the content, edit `assets/data.js`. Every page is generated from it.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. The encryption demo needs `localhost` or `https`.

&copy; Muhammad Aysh Khan
