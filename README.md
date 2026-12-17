# calebzaleski.com

My personal start page, the first thing I see when I open Safari. It's a simple
dashboard with my daily info (Bible verse, quote of the day, a stock price, and a
creative way to say no), my 2027 goals, and links to my projects. Still a work in progress.

🔗 **[calebzaleski.com](https://calebzaleski.com)**

## Layout

```
site/            everything the web server shows
  index.html     home page   (/home)
  about.html     about page  (/about)
  projects/      project pages (/recipe_app, /webserver, /3d_printing, /admin)
  partials/      navbar.html, loaded into every page by js/navbar.js
  css/  js/  images/  files/
nginx/           web server config (page addresses live here)
Dockerfile       builds the nginx image Coolify runs
.github/         clears the Cloudflare cache after each push to main
```
