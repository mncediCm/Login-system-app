# Nova Login & Registration Demo

A responsive multi-page login system built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — sign-in page
- `register.html` — new account registration
- `dashboard.html` — protected dashboard
- `style.css` — shared styling
- `auth.js` — registration, login, session and logout logic

## Publish on GitHub Pages
Upload all five files to the root of your existing `login-system` repository, replacing the old `index.html`, `style.css` and `script.js`. Add `register.html`, `dashboard.html` and `auth.js`. The old `script.js` is no longer used.

In GitHub, open **Settings → Pages** and ensure deployment is from the `main` branch and `/ (root)`.

## Important
This is a front-end learning/demo project. Accounts are stored in the visitor's browser using localStorage, and password hashes are derived with Web Crypto. Accounts do not sync across devices or browsers, and clearing browser data removes them. For real users, use a secure backend authentication service.

Updated login system - December 2026
