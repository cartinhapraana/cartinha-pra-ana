// ======================================
// PLAYER GLOBAL
// ======================================

const bgMusic =
    document.getElementById("bgMusic");

const DEFAULT_VOLUME = 0.6;
const volumeSlider = document.getElementById("volumeSlider");
const volumeValueLabel = document.getElementById("volumeValue");
const volumeDownBtn = document.getElementById("volumeDownBtn");
const volumeUpBtn = document.getElementById("volumeUpBtn");

bgMusic.loop = true;
bgMusic.volume = DEFAULT_VOLUME;

let musicStarted = false;
let currentVolume = DEFAULT_VOLUME;

const tracks = {

    angel:
        "audio/angel.mp3",

    automaticamente:
        "audio/automaticamente.mp3",

    iris:
        "audio/iris.mp3",

    cintura:
        "audio/cintura-ignorante.mp3",

    chicago:
        "audio/chicago.mp3"

};

// ======================================
// TRACK ATUAL
// ======================================

let currentTrack = null;

// ======================================
// INIT INTRO MUSIC
// ======================================

function initIntroMusic() {

    if (musicStarted) return;

    musicStarted = true;

    bgMusic.muted = false;
    bgMusic.src = tracks["angel"];
    bgMusic.load();
    bgMusic.volume = 0;

    bgMusic.play()
    .then(() => {

        console.log("Música de intro iniciada: angel.mp3");
        fadeIn(currentVolume);

        setTimeout(() => {

            if (typeof moveToHeartScene === "function") {

                moveToHeartScene();

            }

        }, 5500);

    })
    .catch(err => {

        console.error("Erro ao iniciar áudio:", err);

    });

}

window.addEventListener(
    "pointerdown",
    initIntroMusic,
    { once: true }
);

window.addEventListener(
    "click",
    initIntroMusic,
    { once: true }
);

window.addEventListener(
    "keydown",
    initIntroMusic,
    { once: true }
);

// ======================================
// PLAY TRACK
// ======================================

function playTrack(trackName) {

    if (currentTrack === trackName)
        return;

    currentTrack = trackName;

    fadeOut(() => {

        bgMusic.src =
            tracks[trackName];

        bgMusic.load();

        bgMusic.volume = 0;

        bgMusic.play()
        .then(() => {

            console.log("Áudio iniciado:", trackName);
            fadeIn(currentVolume);

        })
        .catch(err => {

            console.log(
                "Autoplay bloqueado:",
                err
            );

        });

    });

}

// ======================================
// FADE IN
// ======================================

function fadeIn(targetVolume = currentVolume) {

    let volume = 0;

    const interval =
        setInterval(() => {

            volume += 0.02;

            if(volume >= targetVolume) {

                volume = targetVolume;

                clearInterval(
                    interval
                );

            }

            bgMusic.volume =
                volume;

        }, 100);

}

// ======================================
// FADE OUT
// ======================================

function fadeOut(callback) {

    if(!bgMusic.src) {

        callback();

        return;

    }

    let volume =
        bgMusic.volume;

    const interval =
        setInterval(() => {

            volume -= 0.02;

            if(volume <= 0) {

                volume = 0;

                bgMusic.volume = 0;

                clearInterval(
                    interval
                );

                callback();

            }
            else {

                bgMusic.volume =
                    volume;

            }

        }, 100);

}

// ======================================
// MUTE TOGGLE
// ======================================

function toggleMute() {

    bgMusic.muted =
        !bgMusic.muted;

}

function updateVolumeUI(value) {
    const percentage = Math.round(value * 100);

    if (volumeSlider) {
        volumeSlider.value = percentage;
    }

    if (volumeValueLabel) {
        volumeValueLabel.textContent = percentage;
    }
}

function adjustVolume(delta) {
    const nextVolume = Math.min(1, Math.max(0, bgMusic.volume + delta));
    setVolume(nextVolume);
}

// ======================================
// VOLUME
// ======================================

function setVolume(value) {

    currentVolume = value;

    if (bgMusic.muted) {
        bgMusic.muted = false;
    }

    updateVolumeUI(value);

    if (!musicStarted) {
        initIntroMusic();
        return;
    }

    bgMusic.volume = value;

}

if (volumeSlider) {
    volumeSlider.addEventListener("input", event => {
        const value = Number(event.target.value) / 100;
        setVolume(value);
    });
}

if (volumeDownBtn) {
    volumeDownBtn.addEventListener("click", () => adjustVolume(-0.05));
}

if (volumeUpBtn) {
    volumeUpBtn.addEventListener("click", () => adjustVolume(0.05));
}

updateVolumeUI(DEFAULT_VOLUME);

// ======================================
// PAUSE
// ======================================

function pauseMusic() {

    bgMusic.pause();

}

// ======================================
// RESUME
// ======================================

function resumeMusic() {

    bgMusic.play();

}

// ======================================
// DEBUG
// ======================================

window.audioController = {

    playTrack,

    pauseMusic,

    resumeMusic,

    toggleMute,

    setVolume

};


document.addEventListener(
    "click",
    () => {

        if(bgMusic.paused &&
           currentTrack !== null) {

            bgMusic.play()
            .catch(() => {});

        }

    },
    { once: true }
);

// ======================================
// VISIBILIDADE
// ======================================


// ======================================
// LOG
// ======================================

console.log(
    "audio system loaded "
);