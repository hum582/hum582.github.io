let instrument = document.querySelector(".instrument");
let keyDisplay = document.querySelector(".key-display");
let synth;

async function playSound(event) {
  let key = event.key.toLowerCase();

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

      synth.triggerAttackRelease("C3", "4n");
    }

    else if (key === "d") {
      instrument.classList.add("wind");
      keyDisplay.textContent = "D — Wind";

      synth.triggerAttackRelease("G2", "2n");
    }

    else if (key === "f") {
      instrument.classList.add("lightning");
      keyDisplay.textContent = "F — Lightning";

      synth.triggerAttackRelease("C6", "16n");
    }
  }
}

document.addEventListener("keydown", playSound);

document.addEventListener("keyup", function(event) {
  if (event.key.toLowerCase() === "f") {
    instrument.classList.remove("lightning");
  }
});