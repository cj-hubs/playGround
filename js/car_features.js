document.addEventListener("DOMContentLoaded", function () {

    var params = new URLSearchParams(window.location.search);
    var carType = params.get("type");

    var sections = document.querySelectorAll(".cars-section");
    var matched = false;

    sections.forEach(function (section) {
        if (section.dataset.type === carType) {
            section.classList.remove("hidden");
            matched = true;
            var heading = section.querySelector("h2");
            if (heading) document.title = heading.textContent + " | JKM Tours & Travels";
        } else {
            section.classList.add("hidden");
        }
    });

    // No / unknown category in the link: show the whole fleet instead of a blank page
    if (!matched) {
        sections.forEach(function (section) { section.classList.remove("hidden"); });
    }
});
