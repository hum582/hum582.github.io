let coat1 = document.querySelector("#coat1");
let coat2 = document.querySelector("#coat2");
let coat3 = document.querySelector("#coat3");
let coat4 = document.querySelector("#coat4");
let coat5 = document.querySelector("#coat5");

let number = document.querySelector("#number");
let name = document.querySelector("#name");
let brand = document.querySelector("#brand");
let note = document.querySelector("#note");

let all = document.querySelector("#all");
let mild = document.querySelector("#mild");
let cold = document.querySelector("#cold");
let rain = document.querySelector("#rain");

let pick = document.querySelector("#pick");
let weather = "all";

function selectCoat(n) {

    coat1.classList.remove("selected");
    coat2.classList.remove("selected");
    coat3.classList.remove("selected");
    coat4.classList.remove("selected");
    coat5.classList.remove("selected");

    if (n === 1) {
        coat1.classList.add("selected");
        number.textContent = "01 / 05";
        name.textContent = "White Puffer Vest";
        brand.textContent = "Canada Goose";
        note.textContent = "A warm layer for colder days.";
    }

    else if (n === 2) {
        coat2.classList.add("selected");
        number.textContent = "02 / 05";
        name.textContent = "Burgundy Waffle Knit";
        brand.textContent = "Stüssy";
        note.textContent = "A casual piece for mild days.";
    }

    else if (n === 3) {
        coat3.classList.add("selected");
        number.textContent = "03 / 05";
        name.textContent = "Grey Cardigan";
        brand.textContent = "CDG PLAY";
        note.textContent = "A simple layer for everyday wear.";
    }

    else if (n === 4) {
        coat4.classList.add("selected");
        number.textContent = "04 / 05";
        name.textContent = "Grey Zip-up Hoodie";
        brand.textContent = "Alexander Wang";
        note.textContent = "A cozy layer for colder days.";
    }

    else if (n === 5) {
        coat5.classList.add("selected");
        number.textContent = "05 / 05";
        name.textContent = "Shell Jacket";
        brand.textContent = "Arc'teryx";
        note.textContent = "An outer layer for windy or rainy days.";
    }
}

coat1.addEventListener("click", function() {
    selectCoat(1);
});

coat2.addEventListener("click", function() {
    selectCoat(2);
});

coat3.addEventListener("click", function() {
    selectCoat(3);
});

coat4.addEventListener("click", function() {
    selectCoat(4);
});

coat5.addEventListener("click", function() {
    selectCoat(5);
});


function filterCoats(type) {

    weather = type;

    coat1.classList.remove("dim");
    coat2.classList.remove("dim");
    coat3.classList.remove("dim");
    coat4.classList.remove("dim");
    coat5.classList.remove("dim");

    all.classList.remove("active");
    mild.classList.remove("active");
    cold.classList.remove("active");
    rain.classList.remove("active");

    if (type === "all") {
        all.classList.add("active");
        selectCoat(1);
    }

    else if (type === "mild") {
        mild.classList.add("active");
        coat1.classList.add("dim");
        coat4.classList.add("dim");
        coat5.classList.add("dim");
        selectCoat(2);
    }

    else if (type === "cold") {
        cold.classList.add("active");
        coat2.classList.add("dim");
        coat3.classList.add("dim");
        coat5.classList.add("dim");
        selectCoat(1);
    }

    else if (type === "rain") {
        rain.classList.add("active");
        coat1.classList.add("dim");
        coat2.classList.add("dim");
        coat3.classList.add("dim");
        coat4.classList.add("dim");
        selectCoat(5);
    }
}

all.addEventListener("click", function() {
    filterCoats("all");
});

mild.addEventListener("click", function() {
    filterCoats("mild");
});

cold.addEventListener("click", function() {
    filterCoats("cold");
});

rain.addEventListener("click", function() {
    filterCoats("rain");
});


pick.addEventListener("click", function() {

    let random = Math.floor(Math.random() * 5) + 1;

    if (weather === "mild") {
        random = Math.floor(Math.random() * 2) + 2;
    }

    else if (weather === "cold") {
        random = Math.floor(Math.random() * 2);

        if (random === 0) {
            random = 1;
        }

        else {
            random = 4;
        }
    }

    else if (weather === "rain") {
        random = 5;
    }

    selectCoat(random);
});

filterCoats("all");
