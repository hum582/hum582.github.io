
let button = document.querySelector(".sound-button");
let synth;

async function playSound() {
  // Start the audio system after the user clicks
  await Tone.start();
  // Create the synthesizer after the first click
  if (!synth) {
    synth = new Tone.Synth().toDestination();
  }
  // Play the note
  synth.triggerAttackRelease("E5", "8n");

}

button.addEventListener("click", playSound);