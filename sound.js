const audioCtx = new AudioContext();

function playClickSound() {
    if (audioCtx.state == "suspended") {
        audioCtx.resume;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 600;
    gain.gain.value = 0.1;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
}
function playCoinSound() {
    if (audioCtx.state == "suspended") {
        audioCtx.resume;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "square";
    osc.frequency.value = 600;
    gain.gain.value = 0.1;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.18)

    osc.start();
    osc.stop(audioCtx.currentTime + 0.18);
}
function playGameOverSound() {
    if (audioCtx.state == "suspended") {
        audioCtx.resume;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.value = 200;
    gain.gain.value = 0.1;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.4);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
}
