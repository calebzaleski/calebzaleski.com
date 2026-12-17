// Loads the shared navbar (partials/navbar.html) into <div id="navbar"> on every page.
fetch('/partials/navbar.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('navbar').innerHTML = html;
    });
