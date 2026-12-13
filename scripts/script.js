const header = document.getElementById("header");
const portfolioLink = document.getElementById("portfolio-link");
const workfieldLink = document.getElementById("workfield-link");

const allAudioElements = document.getElementsByTagName("audio");
const headerAudio = document.getElementById("header-audio");
const portfolioAudio = document.getElementById("portfolio-audio");
const workfieldAudio = document.getElementById("workfield-audio");
const pingSound = document.getElementById("ping-sound");
const introAudio = document.getElementById("intro-audio");

const allSounds = [pingSound, introAudio, headerAudio, portfolioAudio, workfieldAudio];

let mainSoundVolume = 0.5;

for (const audio of allAudioElements) {
    audio.volume = mainSoundVolume;
};

const playSound = (soundToPlay) => {
    if (orb && orb.isPaused) return;

    for (const sound of allSounds) {
        sound.pause();
        sound.currentTime = 0;
    }
    soundToPlay.play();
}

// const playEnterSound = () => {
//     testAudio.play().catch(() => {
//         document.addEventListener("click", () => {
//             testAudio.play();
//         }, { once: true });
//     });
// };

header.addEventListener("mouseenter", () => {
    playSound(headerAudio);
});

portfolioLink.addEventListener("mouseenter", () => {
    playSound(portfolioAudio);
});

workfieldLink.addEventListener("mouseenter", () => {
    playSound(workfieldAudio);
});

window.addEventListener("DOMContentLoaded", () => {
    playSound(pingSound);
    setTimeout(() => {
        playSound(introAudio);
    }, 800);
});