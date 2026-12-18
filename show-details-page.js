const detailsContainer = document.getElementById("showDetails");
const showId = new URLSearchParams(window.location.search).get("id");

function appendDetail(container, label, value) {
    if (value === undefined || value === null || value === "") {
        return;
    }

    const paragraph = document.createElement("p");
    const labelElement = document.createElement("strong");
    labelElement.textContent = `${label}: `;
    paragraph.append(labelElement, document.createTextNode(String(value)));
    container.appendChild(paragraph);
}

if (!showId || !/^\d+$/.test(showId)) {
    detailsContainer.textContent = "No valid show ID was provided.";
} else {
    fetch(`https://api.tvmaze.com/shows/${encodeURIComponent(showId)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Show details could not be loaded: ${response.status}`);
            }
            return response.json();
        })
        .then(show => {
            document.title = `${show.name} | MovieFinder`;
            detailsContainer.replaceChildren();

            const heading = document.createElement("h1");
            heading.textContent = show.name;
            detailsContainer.appendChild(heading);

            const card = document.createElement("section");
            card.classList.add("show-detail-card");

            if (show.image) {
                const image = document.createElement("img");
                image.src = show.image.original || show.image.medium;
                image.alt = `Poster von ${show.name}`;
                card.appendChild(image);
            }

            const information = document.createElement("div");
            information.classList.add("show-detail-information");
            appendDetail(information, "Year", show.premiered?.slice(0, 4));
            appendDetail(information, "Genres", show.genres?.join(", "));
            appendDetail(information, "Rating", show.rating?.average);
            appendDetail(information, "Status", show.status);
            appendDetail(information, "Language", show.language);
            appendDetail(information, "Runtime", show.runtime ? `${show.runtime} minutes` : null);
            appendDetail(information, "Network", show.network?.name || show.webChannel?.name);

            const summary = document.createElement("div");
            summary.classList.add("show-detail-summary");
            const summaryHeading = document.createElement("h2");
            summaryHeading.textContent = "Summary";
            summary.appendChild(summaryHeading);

            const summaryText = document.createElement("p");
            summaryText.textContent = show.summary
                ? new DOMParser().parseFromString(show.summary, "text/html").body.textContent
                    .replace(/\s+/g, " ")
                    .trim()
                : "No summary available.";
            summary.appendChild(summaryText);
            information.appendChild(summary);

            card.appendChild(information);
            detailsContainer.appendChild(card);
        })
        .catch(error => {
            console.error("Error loading show details:", error);
            detailsContainer.textContent = "Show details could not be loaded.";
        });
}
