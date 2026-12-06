// Music to be used
const drumroll = new Audio('./assets/music/Drum_Roll.mp3');
const winner = new Audio('./assets/music/You_Win.mp3');

const CURTAIN_MS = 1000; // how long the curtains take to close (see .curtain__panel in curtains.css)
const REVEAL_MS = 4000;  // when the curtains open again, timed to the drumroll

let revealing = false;

/**
 * The Re-Shuffle button: close the curtains, drumroll, shuffle behind the
 * curtains, then open them with the winning music.
 */
function startReshuffle() {
    if (revealing) return;
    revealing = true;
    setButtonsDisabled(true);

    winner.pause();
    playFromStart(drumroll);
    document.querySelector(".curtain").classList.remove("is-open");

    // Only change the names once the curtains are shut, so nobody gets a peek
    setTimeout(runShuffle, CURTAIN_MS);

    setTimeout(() => {
        document.querySelector(".curtain").classList.add("is-open");
        playFromStart(winner);
        revealing = false;
        setButtonsDisabled(false);
    }, REVEAL_MS);
}

function playFromStart(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => { }); // a browser may block sound; the shuffle still works
}

// Save buttons only work once there is a new shuffle to save
function setButtonsDisabled(disabled) {
    document.getElementById("shuffle-button").disabled = disabled;
    document.querySelectorAll(".save-button").forEach(button => {
        button.disabled = disabled || !shuffled[button.dataset.group];
    });
}
