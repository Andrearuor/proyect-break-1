const navItems = [
    { name: "Reloj", path: "reloj.html", icon: "⏱️" }, 
    { name: "Tiempo", path: "weather.html", icon: "🌤️" }, 
    { name: "Key", path: "key.html", icon: "🔑" }, 
    { name: "Links", path: "links.html", icon: "🔗" }
];

export function renderFooter() {
    const footerEl = document.getElementById("main-footer");
    if (!footerEl) return;

    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    // console.log("Footer -> ruta actual:", currentPath, "Elemento footer:", footerEl);

    const navLinksHTML = navItems.map((item) => {
        const isActive = currentPath === item.path ? "active" : "";

        return `
        <a href="${item.path}" class="nav-item ${isActive}">
        <span class="nav-icon">${item.icon}</span>
        </a>
        `;
    }) .join("");

    footerEl.innerHTML = `
    <nav class="footer-nav">
    ${navLinksHTML}
    </nav>`;
}