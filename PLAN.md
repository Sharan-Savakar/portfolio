# Portfolio plan

A developer portfolio, mainly for internship applications. The site should be a project in its own right, not only a list of projects.

## How to work with me
- Before each change, say in simple words why we are making it and what part it plays in the site.
- Give me options with a recommendation when there is a real choice.
- Make small changes, one at a time, so I can review each one.
- Use a branch per feature, then a pull request. Don't commit straight to main.

## Setup
- Windows, Git Bash. Node comes from the conda env: `conda activate portfolio`.
- Stack: React with Next.js.

## Steps
1. **Setup:** GitHub repo, clone, generate the Next.js app, first commit and push.
2. **Design and v1:** pick a real Next.js-friendly template or design (not a generic AI look). Sections: About, Experience (OnFinance AI internship, text-to-URL generator), Projects (placeholder), Contact/Resume.
3. **Deploy:** compare GitHub Pages, Netlify, Vercel and Cloudflare Pages, then deploy automatically on every push. Set the Node version on the host. Custom domain is optional.
4. **Make it a project:** brainstorm the big idea first (a terminal mode is only one candidate). Also consider GitHub Actions checks, Lighthouse scores, and adding the Upal project.
