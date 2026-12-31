# Escalation Website

A responsive static website starter for the Escalation community.

## Files
- `index.html` — homepage
- `blog.html` — news and blog feed
- `development.html` — development page
- `about.html` — about page
- `css/style.css` — all styles
- `js/main.js` — navigation and sample blog rendering

## Before publishing
1. Replace every `https://discord.gg/` placeholder with the correct Escalation Discord invite.
2. Replace the example posts in `js/main.js` with approved public updates.
3. Review all copy and links.
4. Do not put Discord bot tokens, passwords, or other secrets in this repository.

## Enable GitHub Pages
In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub will show the published URL when deployment completes.

## Discord integration (future phase)
GitHub Pages only serves static files; it cannot run a continuously running Python Discord bot or securely store bot credentials. The Discord bot and publishing API will need a separate backend host. Keep any bot token in that host's secret/environment settings, never in this repository.
