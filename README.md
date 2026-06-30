# Daniel Reyes for City Council — District 4

A single-page campaign website template built with plain HTML, CSS, and JavaScript — no build tools or frameworks required.

> **Note:** This is a sample / portfolio site created for demonstration purposes only. Daniel Reyes, District 4, and all content shown are fictional and not affiliated with any real candidate, campaign, or election.

![Website screenshot](./assets/screencapture.jpg)

## Features

- Fully responsive layout (desktop, tablet, and mobile breakpoints)
- Accessible mobile navigation menu (keyboard support, `aria-expanded`/`aria-controls`, closes on outside click or `Escape`)
- Sections: Hero, Stats, About, Issues/Platform, Endorsements, Volunteer/Donate, Contact
- No dependencies, no build step — just static files

## Project Structure

```
.
├── index.html      # Page markup and content
├── style.css       # All styling, including responsive breakpoints
├── script.js       # Mobile nav toggle logic
└── assets/
    ├── favicon.jpg
    ├── Daniel-Reyes.jpg
    └── screencapture.jpg
```

## Getting Started

Clone the repo and open `index.html` directly in a browser, or serve it locally:

```bash
git clone <your-repo-url>
cd <repo-folder>
npx serve .
```

## Deployment

This site is plain static HTML/CSS/JS, so it deploys to [Netlify](https://www.netlify.com) with no build command needed.

1. Push the repo to GitHub.
2. In Netlify, create a new site from Git, select the repo, and leave the build command blank with the publish directory set to `.`.
3. Deploy — Netlify will auto-redeploy on every push to the connected branch.

You can also drag-and-drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop) for a quick one-off deploy.

## License

This project is provided as-is for demonstration/portfolio purposes.
