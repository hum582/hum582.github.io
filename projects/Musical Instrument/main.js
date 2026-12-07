let instrument = document.querySelector(".instrument");
let keyDisplay = document.querySelector(".key-display");
let synth;

async function playSound(key) {
  if (key === "a" || key === "s" || key === "d" || key === "f") {
    await Tone.start();

    if (!synth) {
      synth = new Tone.Synth().toDestination();
      synth.volume.value = -15;
    }

    instrument.classList.remove(
      "drizzle", "heavy", "wind", "lightning"
    );

    if (key === "a") {
      instrument.classList.add("drizzle");
      keyDisplay.textContent = "A — Drizzle";
      synth.triggerAttackRelease("E5", "8n");
    }

    else if (key === "s") {
      instrument.classList.add("heavy");
      keyDisplay.textContent = "S — Heavy Rain";
      synth.triggerAttackRelease("C4", "4n");
    } 

    else if (key === "d") {
      instrument.classList.add("wind");
      keyDisplay.textContent = "D — Wind";
      synth.triggerAttackRelease("G4", "2n");
    }

    else if (key === "f") {
      instrument.classList.add("lightning");
      keyDisplay.textContent = "F — Lightning";
      synth.triggerAttackRelease("C6", "16n");
    }
  }
}

document.addEventListener("keydown", function(event) {
  playSound(event.key.toLowerCase());
});

let buttons = document.querySelectorAll(".instructions button");

document.querySelector("#a").addEventListener("click", function() {
  playSound("a");
});

document.querySelector("#s").addEventListener("click", function() {
  playSound("s");
});

document.querySelector("#d").addEventListener("click", function() {
  playSound("d");
});

document.querySelector("#f").addEventListener("click", function() {
  playSound("f");
});
