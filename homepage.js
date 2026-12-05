let creations = [];
let current = -1;

const image = document.getElementById("featured-img");
const featuredName = document.getElementById("featured-name");
const description = document.getElementById("featured-description");
const next = document.getElementById("featured-next");

async function loadCreations() {
    try {
        const response = await fetch("gallery.html");

        if (!response.ok) {
            throw new Error("Unable to load gallery");
        }

        const html = await response.text();
        const parser = new DOMParser();
        const gallery = parser.parseFromString(html, "text/html");

        creations = Array.from(
            gallery.querySelectorAll(".gallery figure")
        ).map(figure => {
            const img = figure.querySelector("img");
            const caption = figure.querySelector("figcaption");

            if (!img || !caption) return null

            return {
                name: caption.textContent.trim(),
                image: new URL(
                    img.getAttribute("src"),
                    response.url
                ).href,
                description: figure.dataset.description || ""
            };
        }).filter(Boolean);

        showCreation();

    } catch (error) {
        console.error("Failed to load creations:", error);
    }
}

function showCreation() {
    if (!creations.length) return;

    let index;

    do {
        index = Math.floor(Math.random() * creations.length);
    } while (index === current && creations.length > 1);

    current = index;

    const creation = creations[current];

    image.src = creation.image;
    image.alt = creation.featuredName;
    name.textContent = creation.name;
    description.textContent = creation.description;

    image.hidden = false;
    next.hidden = creations.length < 2;
}

next.addEventListener("click", showCreation);

loadCreations();
