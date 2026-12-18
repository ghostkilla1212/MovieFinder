const urlParameter = new URLSearchParams(window.location.search);
const mySearchTerm = urlParameter.get('query');
const container = document.querySelector('.cards-container');

if (mySearchTerm) {
    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(mySearchTerm)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Suche fehlgeschlagen: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            container.replaceChildren();
            data.forEach(item => {
                const show = item.show;
                const card = document.createElement("article");
                card.classList.add("cards");

                if (show.image) {
                    const image = document.createElement("img");
                    image.classList.add("movie-poster");
                    image.src = show.image.medium;
                    image.alt = show.name;
                    card.appendChild(image);
                }

                const title = document.createElement("h2");
                title.textContent = show.name;
                card.append(title, createShowDetailsLink(show));
                container.appendChild(card);
            });
        })
        .catch(error => console.error("Error loading shows:", error));
} else {
    container.textContent = "Please enter a search term.";
}