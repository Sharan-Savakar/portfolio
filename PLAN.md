# Portfolio plan: home page first

For now we only build the home page. Everything else waits until it's done.

## How to work with me
- Before each change, say in simple words why we are making it and what part it plays in the site.
- Give me options with a recommendation when there is a real choice.
- Make small changes, one at a time, so I can review each one.
- Use a branch per feature, then a pull request. Don't commit straight to main.
- Sharan makes the commits and pushes himself. Claude edits files and gives the exact commands to run, and does not commit or push.

## Setup
- Windows, Git Bash. Node comes from the conda env: `conda activate portfolio`.
- Stack: React with Next.js.

## Home page steps
1. **Branch:** `fresh-start`, made from `main`. Done.
2. **Hello World:** replace the default Next.js page with a page that shows only the text "Hello World". No buttons.
3. **Background:** add an animated background from React Bits (Letter Glitch, by David Haz). It reacts to the cursor. Credit the author in the code.
   - Open choices: JavaScript with plain CSS (simplest, my recommendation to start) or TypeScript with Tailwind (the other variant on the same page).
   - Copy the code by hand, or use the install command from the page.
4. **Check:** run the site locally and look at it together before we keep anything.
5. **Pull request:** open a PR from `fresh-start` into `main`.

## Later (not part of the home page)
- About, Experience, Projects and Contact sections.
- Deploy automatically on every push.
- The "big idea" that makes it a project in its own right.
