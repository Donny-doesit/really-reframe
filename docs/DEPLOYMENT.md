# GitHub Pages demo

The site is a static Vite/React application deployed from `main` to:

https://donny-doesit.github.io/really-reframe/

## One-time repository setup

1. Open GitHub → repository **Settings** → **Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Merge the GitHub Pages deployment pull request.
4. Open **Actions** → **Deploy demo to GitHub Pages** and check the workflow result.
5. If automatic deployment has not begun, use **Run workflow** on the `main` branch.
6. Once the deploy job succeeds, open the address above.

The Vite `base` is set to `/really-reframe/` for correct asset loading on project Pages.

## Current demo limitations

The before-and-after preview is illustrative and does **not** load or modify the supplied website. The proposal is generated locally in the browser. No site scraping, real screenshots, backend, AI redesign, or customer data persistence is implemented.

## Troubleshooting

- **404:** Check Settings → Pages → Source is GitHub Actions and the deploy workflow succeeded.
- **Blank page or missing assets:** Confirm `vite.config.ts` uses `base: '/really-reframe/'`.
- **Deployment blocked:** Check the deploy job details, repository Pages settings, and Actions permissions.
