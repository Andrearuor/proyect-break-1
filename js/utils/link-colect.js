const storage_key = "dashboard_user_links";

function getStoredLinks() {
    const stored = localStorage.getItem(storage_key);
    return stored ? JSON.parse(stored) : [];
}

function saveLinks(links) {
    localStorage.setItem(storage_key, JSON.stringify(links));
}

function formatoUrl(url) {
   let cleanUrl = url.trim();

   if (!cleanUrl) return null;

   if (cleanUrl.includes("://") && !cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
    return null;
   }

   if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
    cleanUrl = `https://${cleanUrl}`;
   }

   try {
    const urlObject = new URL(cleanUrl);

    if (!urlObject.hostname.includes(".")) {
        return null;
    }

    return urlObject.href;
   } catch (e) {
    return null;
   }
}

function renderLinks() {
    const linksListEl = document.getElementById("links-list");
    if (!linksListEl) return;

    const links = getStoredLinks();
    linksListEl.innerHTML = "";

    links.forEach((linkItem) => {
        const li = document.createElement("li");
        li.className = "link-item";

        li.innerHTML = `
            <a href="${linkItem.url}" target="_blank" rel="noopener noreferrer" class="link-anchor">
                <span class="link-title">${linkItem.title}</span>
            </a>
            <button class="btn-delete-link" data-id="${linkItem.id}" title="X">X</button>
        `;

        const deleteBtn = li.querySelector(".btn-delete-link");
        deleteBtn.addEventListener("click", ()=> {
            deleteLink(linkItem.id);
        });
        
        linksListEl.appendChild(li);
    });
}

function addLink(title, url) {
    const links = getStoredLinks();

    const newLink = {
        id: Date.now(),
        title: title.trim(),
        url: formatoUrl(url.trim())
    };
    links.push(newLink);
    saveLinks(links);
    renderLinks();
    
}

function deleteLink(id) {
    let links = getStoredLinks();
    links = links.filter((link) => link.id !== id);
    saveLinks(links);
    renderLinks();
}

export function initLinks() {
    const formEl = document.getElementById("links-form");
    const listEl = document.getElementById("links-list");

    if (!listEl) return;

    renderLinks();

    if (formEl) {
        formEl.addEventListener("submit", (e) => {
            e.preventDefault();

            const titleInput = document.getElementById("link-title-input");
            const urlInput = document.getElementById("link-url-input");

            const title = titleInput.value;
            const url = urlInput.value;

            if (title && url) {
                addLink(title, url);
                titleInput.value = "";
                urlInput.value = "";
            }
        });
    }
}