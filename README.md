# Zenova Website

The official public website for the **Zenova OS** project. This repository is intentionally separate from the operating-system source repository.

## Stack

- Semantic HTML
- Responsive CSS
- Vanilla JavaScript
- GitHub Pages deployment through GitHub Actions

There is no package manager, build step, framework runtime or server requirement.

## Preview locally

Open `index.html` in a browser, or run a static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy with GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` publishes the repository root whenever a commit is pushed to `main`, and can also be run manually.

In repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions** if it is not already selected. The workflow deploys the site to the repository's GitHub Pages URL.

## Project links

- Website source: https://github.com/Isaacog12/zenova-website
- Zenova OS source: https://github.com/Isaacog12/zenova-os
- OS releases: https://github.com/Isaacog12/zenova-os/releases
- Issues and feedback: https://github.com/Isaacog12/zenova-os/issues

## Content accuracy

Zenova is under active development. Feature descriptions distinguish project goals from completed functionality. Do not describe experimental builds as stable releases. Update the copy and compatibility notes as verified project milestones are reached.

## License

No license is asserted by this repository. Add a license after deciding how the website source should be reused.