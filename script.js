const header = document.getElementById("header");

const allAudios = document.getElementsByTagName("audio");
const headerAudio = document.getElementById("header-audio");
const portfolioAudio = document.getElementById("portfolio-audio");
const workfieldAudio = document.getElementById("workfield-audio");

const mainSoundVolume = 0.5;

for (audio of allAudios) {
    audio.volume = mainSoundVolume;
};

const playEnterSound = () => {
    testAudio.play().catch(() => {
        document.addEventListener("click", () => {
            testAudio.play();
        }, { once: true });
    });
};

const playSound = (sound) => {
    const soundClone = sound.cloneNode();
    soundClone.volume = mainSoundVolume;
    soundClone.play();
};

header.addEventListener("mousemove", () => {
    headerAudio.play();
});