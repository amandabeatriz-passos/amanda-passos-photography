function setupCarousel(trackId, viewportId, prevId, nextId) {
    const track = document.getElementById(trackId);
    const viewport = document.getElementById(viewportId);
    const prevButton = document.getElementById(prevId);
    const nextButton = document.getElementById(nextId);

    function getStep() {
        const firstImage = track.querySelector("img");
        return firstImage.getBoundingClientRect().width + 18;
    }

    nextButton.addEventListener("click", function () {
        const reachedEnd = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 5;

        if (reachedEnd) {
            viewport.scrollTo({ left: 0, behavior: "smooth" });
        } else {
            viewport.scrollBy({ left: getStep(), behavior: "smooth" });
        }
    });

    prevButton.addEventListener("click", function () {
        const atStart = viewport.scrollLeft <= 5;

        if (atStart) {
            viewport.scrollTo({ left: viewport.scrollWidth, behavior: "smooth" });
        } else {
            viewport.scrollBy({ left: -getStep(), behavior: "smooth" });
        }
    });
}

setupCarousel("portrait-track", "portrait-viewport", "portrait-prev", "portrait-next");
setupCarousel("events-track", "events-viewport", "events-prev", "events-next");


const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const type = document.getElementById("type").value;
    const message = document.getElementById("message").value;

    const text = "Hi Amanda, I'm " + name + ". Shoot type: " + type + ". " + message;
    const url = "https://wa.me/5541999861228?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
});