let image = document.querySelector("#image");
let name = document.querySelector("#name");
let category = document.querySelector("#category");

function showPreview(file, title, type) {
    image.src = "previews/" + file + ".png";
    name.textContent = title;
    category.textContent = type;
}

document.querySelector("#walk").addEventListener("mouseenter", function() {
    showPreview("walk", "Walk", "Digital Storytelling");
});

document.querySelector("#recipe").addEventListener("mouseenter", function() {
    showPreview("recipe", "Recipe", "Web Editorial");
});

document.querySelector("#visual").addEventListener("mouseenter", function() {
    showPreview("visual", "Visual Only", "Visual Experiment");
});

document.querySelector("#midterm").addEventListener("mouseenter", function() {
    showPreview("midterm", "Midterm Reflection", "Design Reflection");
});

document.querySelector("#website").addEventListener("mouseenter", function() {
    showPreview("recreate", "Re-create a Website", "Web Reconstruction");
});

document.querySelector("#clock").addEventListener("mouseenter", function() {
    showPreview("clock", "Growing City Clock", "Time & Interaction");
});

document.querySelector("#zine").addEventListener("mouseenter", function() {
    showPreview("zine", "Zine", "Digital Publication");
});

document.querySelector("#music").addEventListener("mouseenter", function() {
    showPreview("instrument", "Musical Instrument", "Sound & Interaction");
});

document.querySelector("#tool").addEventListener("mouseenter", function() {
    showPreview("tool", "My Winter Wardrobe", "Personal Digital Tool");
});