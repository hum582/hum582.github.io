let image = document.querySelector("#image");
let name = document.querySelector("#name");
let category = document.querySelector("#category");

function showPreview(number, title, type) {
    image.src = "previews/" + number + ".jpg";
    name.textContent = title;
    category.textContent = type;
}

document.querySelector("#walk").addEventListener("mouseenter", function() {
    showPreview("01", "Walk", "Digital Storytelling");
});

document.querySelector("#recipe").addEventListener("mouseenter", function() {
    showPreview("02", "Recipe", "Web Editorial");
});

document.querySelector("#visual").addEventListener("mouseenter", function() {
    showPreview("03", "Visual Only", "Visual Experiment");
});

document.querySelector("#midterm").addEventListener("mouseenter", function() {
    showPreview("04", "Midterm Reflection", "Design Reflection");
});

document.querySelector("#website").addEventListener("mouseenter", function() {
    showPreview("05", "Re-create a Website", "Web Reconstruction");
});

document.querySelector("#clock").addEventListener("mouseenter", function() {
    showPreview("06", "Growing City Clock", "Time & Interaction");
});

document.querySelector("#zine").addEventListener("mouseenter", function() {
    showPreview("07", "Zine", "Digital Publication");
});

document.querySelector("#music").addEventListener("mouseenter", function() {
    showPreview("08", "Musical Instrument", "Sound & Interaction");
});