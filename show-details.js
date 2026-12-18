function createShowDetailsLink(show) {
    const link = document.createElement("a");
    link.classList.add("show-details-toggle");
    link.textContent = "More info";
    link.href = `show-details.html?id=${encodeURIComponent(show.id)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
}
