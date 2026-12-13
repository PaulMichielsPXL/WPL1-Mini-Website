const headerAudio = document.getElementById("header-audio");
const header = document.getElementById("header");

const mainSoundVolume = 0.5;
headerAudio.volume = mainSoundVolume;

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