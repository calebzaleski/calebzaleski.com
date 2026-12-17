// About page: content and rendering. Edit the ABOUT object to change what the page shows.
// learning: true puts a small pulsing dot on a language or tool.

const ABOUT = {
    bio: "I am a freshman pursuing a B.S. in Computer Science & Engineering in the Honors program at The Ohio State University, working toward a dual degree in Data Analytics. On campus I'm a sponsorship point of contact for HACK OHI/O, and I'm planning to join the Marine Corps Reserve officer program to work in intelligence. Outside of class I build and run my own servers. This site and my APIs are self-hosted with Docker, Coolify and Cloudflare. For fun I design 3D-printed parts in Fusion 360 and print them on my Bambu Lab P1S. When I have free time, I like to spend it outdoors hiking and soaking up the sun with my family and friends. I also enjoy watching F1 and baseball when it is not so nice out.",
    links: [
        { label: "GitHub", href: "https://github.com/calebzaleski" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/caleb-zaleski" },
        { label: "Résumé", href: "/files/Caleb_Zaleski_CV.pdf" },
    ],

    projects: [
        { name: "Biblically Compare", year: "2026", repo: "https://github.com/calebzaleski/biblically-compare",
          tags: ["FastAPI", "Python", "Swift"],
          text: "Connects KJV and ESV passages to the original Hebrew and Greek, with word-level details, dictionary entries and full-text search." },
        { name: "calebzaleski.com", year: "2025", repo: "https://github.com/calebzaleski/calebzaleski.com",
          tags: ["HTML", "CSS", "JavaScript", "Docker"],
          text: "My daily dashboard: verse, quote, stocks and goals, self-hosted on a Raspberry Pi 5 behind Cloudflare." },
        { name: "Plants Made Simple", year: "2026", repo: "https://github.com/calebzaleski/plants_made_simple",
          tags: ["Python", "Docker", "HTML", "JavaScript"],
          text: "A simple household plant tracker: a Python server and website I host myself." },
        { name: "Workbench Sensor", year: "2026",
          tags: ["C++", "ESP32", "MQTT"],
          text: "An ESP32 that watches air quality and room presence, then runs the bench lights and solder-smoke fans." },
    ],

    languages: ["Python", "HTML", "Swift", "JavaScript", "CSS", "Java", { name: "C / C++", learning: true }, "SQL"],

    tools: [
        { group: "Servers", items: ["Raspberry Pi", "Docker", "Coolify", "Cloudflare", "Linux", "nginx", "FastAPI"] },
        { group: "Hardware", items: ["Arduino", "PlatformIO", "ESP32", { name: "MQTT", learning: true }, { name: "KiCad", learning: true }, "3D Printing", "Fusion 360"] },
        { group: "Dev apps", items: ["Git & GitHub", "Xcode"] },
        { group: "Databases", items: ["PostgreSQL", "SQLite"] },
    ],
};

const $ = id => document.getElementById(id);

// Escapes text before it goes into HTML
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Two-letter badge, e.g. "Raspberry Pi" -> "RP", "Python" -> "Py"
function badge(name) {
    const words = name.replace(/[^A-Za-z0-9+ ]/g, " ").split(/\s+/).filter(Boolean);
    return words.length > 1 ? (words[0][0] + words[1][0]).toUpperCase() : words[0].slice(0, 2);
}

function cell(item) {
    const { name, learning } = typeof item === "string" ? { name: item } : item;
    return `<div class="cell"><span class="icon">${esc(badge(name))}</span><div><p>${esc(name)}</p></div>` +
        (learning ? '<i class="dot" title="Currently learning"></i>' : "") + "</div>";
}

function project(p, i) {
    const title = p.repo ? `<a href="${esc(p.repo)}">${esc(p.name)} <small>↗</small></a>` : esc(p.name);
    return `<div class="prow"><span class="mono">${String(i + 1).padStart(2, "0")}</span><h3>${title}</h3>` +
        `<p>${esc(p.text)}</p><span class="mono">${esc(p.year)} · ${esc(p.tags.join(", "))}</span></div>`;
}

$("bio").textContent = ABOUT.bio;
$("links").innerHTML = ABOUT.links.map(l => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join("");
$("project-list").innerHTML = ABOUT.projects.map(project).join("");
$("lang-grid").innerHTML = ABOUT.languages.map(cell).join("");
$("tool-groups").innerHTML = ABOUT.tools.map(g =>
    `<div class="group">// ${esc(g.group)}</div><div class="matrix">${g.items.map(cell).join("")}</div>`).join("");
$("year").textContent = new Date().getFullYear();

// Theme button: auto -> light -> dark
(function theme() {
    const btn = $("theme"), key = "about-theme", order = ["auto", "light", "dark"];
    const media = matchMedia("(prefers-color-scheme: dark)");
    let mode = localStorage.getItem(key) || "auto";
    const apply = () => {
        const dark = mode === "dark" || (mode === "auto" && media.matches);
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        btn.textContent = `[${mode}]`;
    };
    apply();
    media.addEventListener("change", apply);
    btn.addEventListener("click", () => {
        mode = order[(order.indexOf(mode) + 1) % 3];
        mode === "auto" ? localStorage.removeItem(key) : localStorage.setItem(key, mode);
        apply();
    });
})();

// Underline the nav link for the section in view
const navLinks = [...document.querySelectorAll(".bar nav a")];
const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach(s => io.observe(s));
