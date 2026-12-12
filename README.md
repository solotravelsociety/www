# Solo Travel Society (`solotravelsociety.com`)

An independent community and editorial publication built with **Jekyll**, **HTML5**, **CSS3**, **Liquid**, and **vanilla JavaScript**.

Solo Travel Society is dedicated to the human, emotional, and psychological realities of traveling alone—serving as an editorial companion to [SoloTraveler.org](https://solotraveler.org), which provides practical solo travel research, reference materials, and planning tools.

---

## Project Architecture

```text
solotravelsociety-jekyll/
├── _config.yml                 # Site settings, collections, plugins, permalinks
├── Gemfile                     # Ruby and Jekyll dependencies
├── index.html                  # Homepage (uses _layouts/home.html)
├── search.json                 # Lightweight JSON index for client-side blog search
├── robots.txt                  # Crawler directives and sitemap reference
├── 404.html                    # Custom 404 page
├── _data/
│   └── navigation.yml          # Header and footer navigation structure
├── _includes/
│   ├── head.html               # Meta tags, Open Graph, JSON-LD structured data, RSS
│   ├── header.html             # Responsive site header and navigation
│   ├── footer.html             # Editorial footer and sister-project link
│   ├── essay-card.html         # Reusable essay/letter summary component
│   ├── post-card.html          # Reusable blog post summary component
│   ├── reading-time.html       # Automatic word-count reading time estimator
│   └── share-links.html        # Privacy-respecting social and copy-link sharing
├── _layouts/
│   ├── default.html            # Base HTML5 document wrapper
│   ├── home.html               # Distinctive editorial homepage layout
│   ├── page.html               # Standard reading layout for About & governance pages
│   ├── essay.html              # Long-form layout for Essays & Letters
│   ├── theme.html              # Standalone hub layout for Themes & Realities
│   ├── project.html            # Individual Community Project layout
│   └── post.html               # Individual Blog post layout
├── _essays/                    # Collection: long-form essays, open letters, reflections
├── _themes/                    # Collection: conceptual editorial hubs
├── _projects/                  # Collection: collaborative community inquiries
├── _posts/                     # Chronological Society blog posts
├── about/                      # About, Philosophy, Editorial Principles, Contribute, Contact, Privacy
├── essays/                     # Essays & Letters index with format filtering
├── themes/                     # Themes & Realities narrative index
├── community-projects/         # Community Projects index
├── blog/                       # Paginated blog index and chronological/tag/category archive
└── assets/
    ├── css/main.css            # Complete responsive editorial stylesheet
    ├── js/main.js              # Mobile menu, format filters, copy-link, and search
    └── images/                 # SVG emblem, favicon, and Open Graph image
```

---

## Local Installation & Development

### Prerequisites
- **Ruby** 3.1 or higher
- **Bundler** (`gem install bundler`)

### Setup Steps
1. Navigate into the project directory:
   ```bash
   cd solotravelsociety-jekyll
   ```
2. Install dependencies:
   ```bash
   bundle install
   ```
3. Run the local Jekyll development server:
   ```bash
   bundle exec jekyll serve --livereload
   ```
4. Open `http://localhost:4000` in your browser.

---

## Content Publishing Guide

### 1. Publishing an Essay or Open Letter (`_essays/`)
Create a new Markdown file in `_essays/` (e.g., `_essays/morning-ferry-to-helgoland.md`):

```yaml
---
layout: essay
title: "Your Essay Title"
format_label: "Essay" # Options: Essay, Open Letter, Personal Reflection, Guest Contribution
date: 2026-12-15
author: "Contributor Name"
author_note: "Brief one-sentence biographical note."
excerpt: "A concise two-sentence summary displayed on index pages and social cards."
themes:
  - independence
  - freedom
project: "a-shared-question" # Optional: links the essay to a Community Project slug
featured: false
---

Your reflective prose in Markdown...
```

### 2. Adding a New Theme (`_themes/`)
Create a new Markdown file in `_themes/` (e.g., `_themes/stillness.md`). Any essay referencing `stillness` in its `themes:` list will automatically appear under **Essays in This Theme**:

```yaml
---
layout: theme
title: "Stillness"
subtitle: "Learning to inhabit unscheduled quiet without rushing to fill it."
summary: "A brief overview displayed on the Themes & Realities index."
order: 7
---

Three reflective paragraphs introducing the theme...
```

### 3. Launching a Community Project (`_projects/`)
Create a Markdown file in `_projects/`:

```yaml
---
layout: project
title: "Project Title"
central_question: "The core question posed to the community?"
summary: "Short overview for the Community Projects index."
status: "ongoing" # ongoing, completed, or archived
initiated: "January 2027"
order: 7
participation_note: "Instructions for how readers can respond."
---

Project description and context...
```

### 4. Publishing a Blog Post (`_posts/`)
Create a standard Jekyll dated file in `_posts/YYYY-MM-DD-slug.md`:

```yaml
---
layout: post
title: "Post Title"
date: 2026-12-20
author: "Editorial Desk"
categories:
  - Announcements
tags:
  - community
  - editorial-notes
featured: false
excerpt: "Summary of the dispatch."
---

Post content...
```

---

## Deployment

### GitHub Pages (with Custom Domain `solotravelsociety.com`)
1. Push this repository to GitHub.
2. Because `jekyll-paginate` and custom collections are used, deploy via **GitHub Actions** (recommended) using the official `actions/jekyll-build-pages` workflow, or build locally with `JEKYLL_ENV=production bundle exec jekyll build` and deploy the `_site/` folder.
3. Configure your custom domain `solotravelsociety.com` in repository settings and point your DNS `A` / `CNAME` records accordingly.
4. Set `JEKYLL_ENV=production` in your build environment so canonical URLs, RSS feeds, and `sitemap.xml` render with `https://solotravelsociety.com`.

### Future Expandability
The collection and layout architecture is designed to grow cleanly without redesigning the site:
- **Interviews & Annual Reflections:** Add `_interviews/` or new `format_label` values in `_essays/`.
- **Community Events & Meetups:** Add an `_events/` collection using the same card and status-badge patterns established in `_projects/`.
- **Additional Thematic Hubs:** Drop new Markdown files into `_themes/` to automatically populate the Themes index and cross-link related essays.
