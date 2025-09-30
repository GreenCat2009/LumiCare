document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href) return;

    // اجازه للروابط الخارجية أو التي تحتوي target="_blank"
    const isExternal = link.target === "_blank" || (link.hostname && link.hostname !== location.hostname);
    if (isExternal) return;

    if (href.startsWith("#")) {
        e.preventDefault();
        // Normalize hash: treat "#" or "#/" as home "#/"
        let normalized = href === "#" ? "#/" : href;
        if (!normalized.startsWith("#/")) {
            normalized = "#/" + normalized.slice(1);
        }
        if (window.location.hash !== normalized) {
            window.location.hash = normalized;
            // handleLocation سيُستدعى تلقائياً عبر حدث hashchange
        } else {
            // Force reload نفس الصفحة (مثلاً لو أردت إعادة تهيئة المحتوى)
            handleLocation();
        }
    }
});


const urlRoutes = {
    "404": { template: "/screens/404.html", title: "404", description: "" },
    "/": { template: "/cards.html", title: "Home", description: "" },
    "/community": { template: "/screens/community.html", title: "Community", description: "" },
    "/chat": { iframe: "https://lumicarechat-production.up.railway.app/", title: "Chat", description: "" },
    "/about": { template: "/screens/about.html", title: "About", description: "" },
    "/awarness": { template: "/screens/awarness.html", title: "Awarness", description: "" },
    "/library": { template: "/screens/library.html", title: "library", description: "" },
    "/video_gallery": { template: "/screens/video.html", title: "Video_Gallery", description: "" },
    "/pdf_gallery": { template: "/screens/pdf.html", title: "PDF_Gallery", description: "" },
    "/book_gallery": { template: "/screens/books.html", title: "Book_Gallery", description: "" },
    "/under_construction": { template: "/screens/under_construction.html", title: "Under Construction", description: "" },
};

async function handleLocation() {
    const hash = window.location.hash || "#/";
    const path = hash.slice(1);
    const route = urlRoutes[path] || urlRoutes["404"];

    try {
        const main = document.getElementById("mainContent");

        if (route.iframe) {
            // لو الروت بتاع iframe
            main.innerHTML = `<iframe src="${route.iframe}" style="width:100%; height:100vh; border:none;"></iframe>`;
        } else {
            const res = await fetch(route.template);
            if (!res.ok) throw new Error("Failed to fetch " + route.template);
            const html = await res.text();
            if (main) main.innerHTML = html;
            if (route.title) document.title = route.title;
            await loadPageAssets(path);
        }

    } catch (err) {
        console.error(err);
        document.getElementById("mainContent").innerHTML = "<h2>Cannot load page</h2>";
    }
}


async function loadPageAssets(path) {
    document.querySelectorAll("link[data-page-style]").forEach(el => el.remove());

    let cssPath, jsPath;

    if (path === "/") {
        cssPath = "/CSS/cards.css";
        jsPath = "/JS/cards.js";
    } else if (path === "/community") {
        cssPath = "/CSS/community.css";
        jsPath = "/JS/community.js";
    } else if (path === "/about") {
        cssPath = "/CSS/about.css";
        jsPath = "/JS/about.js";
    } else if (path === "/library") {
        cssPath = "/CSS/library.css";
        jsPath = "/JS/library.js";
    } else if (path === "/video_gallery" || path === "/pdf_gallery" || path === "/book_gallery") {
        cssPath = "CSS/library.css";
    } else if (path === "/awarness") {
        cssPath = "/CSS/awarness.css";
        jsPath = "/JS/awarness.js";
    }

    // حمّل CSS
    if (cssPath) {
        try {
            const res = await fetch(cssPath);
            if (res.ok) {
                const link = document.createElement("link");
                link.rel = "stylesheet";
                link.href = cssPath;
                link.setAttribute("data-page-style", "");
                document.head.appendChild(link);
            }
        } catch (_) { }
    }

    // حمّل JS
    if (jsPath) {
        try {
            const res = await fetch(jsPath);
            if (res.ok) {
                await loadScript(jsPath);
            }
        } catch (_) { }
    }

    if (path === "/") {
        await loadSwiper();
        if (typeof initCardsPage === "function") {
            initCardsPage();
        }
    }
}



function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.defer = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
}

function loadSwiper() {
    return new Promise((resolve, reject) => {
        // CSS
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/CSS/swiper-bundle.min.css";
        document.head.appendChild(link);

        // JS
        const script = document.createElement("script");
        script.src = "/JS/swiper-bundle.min.js";
        script.defer = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
}

window.addEventListener("hashchange", handleLocation);
handleLocation();



