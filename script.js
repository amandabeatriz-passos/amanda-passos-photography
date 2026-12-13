
const portraitTrack = document.getElementById("portrait-track");
const portraitViewport = document.querySelector(".gallery-viewport");

const portraitNext = document.getElementById("portrait-next");
const portraitPrev = document.getElementById("portrait-prev");

function getPortraitStep() {
    const firstImage = portraitTrack.querySelector("img");
    return firstImage.getBoundingClientRect().width + 18;
}

portraitNext.addEventListener("click", function () {
    portraitViewport.scrollBy({
        left: getPortraitStep(),
        behavior: "smooth"
    });
});

portraitPrev.addEventListener("click", function () {
    portraitViewport.scrollBy({
        left: -getPortraitStep(),
        behavior: "smooth"
    });
});


const eventsTrack = document.getElementById("events-track");
const eventsViewport = document.getElementById("events-viewport");

const eventsNext = document.getElementById("events-next");
const eventsPrev = document.getElementById("events-prev");

function getEventsStep() {
    const firstImage = eventsTrack.querySelector("img");
    return firstImage.getBoundingClientRect().width + 18;
}

eventsNext.addEventListener("click", function () {
    eventsViewport.scrollBy({
        left: getEventsStep(),
        behavior: "smooth"
    });
});

eventsPrev.addEventListener("click", function () {
    eventsViewport.scrollBy({
        left: -getEventsStep(),
        behavior: "smooth"
    });
});
