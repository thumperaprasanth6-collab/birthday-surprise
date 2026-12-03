
function checkPin() {

    const enteredPin = document.getElementById("pin").value;
    const correctPin = "1509";

    const lockScreen = document.getElementById("lockScreen");
    const surpriseContent = document.getElementById("surpriseContent");
    const message = document.getElementById("message");

    if (enteredPin === correctPin) {

        lockScreen.hidden = true;
        surpriseContent.hidden = false;

        // Background Music
        const music = document.getElementById("bgMusic");

        if (music) {
            music.volume = 0.5;
            music.play().catch(error => {
                console.log("Music error:", error);
            });
        }

        // Background Video
        const video = document.getElementById("bgVideo");

        if (video) {
            video.currentTime = 0;
            video.play().catch(error => {
                console.log("Video error:", error);
            });
        }

    } else {

        message.innerHTML = "Wrong PIN! Try Again 🌸";
        document.getElementById("pin").value = "";

    }
}


// Secret Surprise
function revealSecret() {

    document.getElementById("secretMessage").hidden = false;

}


// Music ON / OFF
function toggleMusic() {

    const music = document.getElementById("bgMusic");
    const btn = document.getElementById("musicBtn");

    if (!music || !btn) return;

    if (music.paused) {

        music.play();
        btn.innerHTML = "🔊 Music ON";

    } else {

        music.pause();
        btn.innerHTML = "🔇 Music OFF";

    }

}
