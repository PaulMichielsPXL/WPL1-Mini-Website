const header = document.getElementById("header");
const portfolioLink = document.getElementById("portfolio-link");
const workfieldLink = document.getElementById("workfield-link");

const allAudioElements = document.getElementsByTagName("audio");
const headerAudio = document.getElementById("header-audio");
const portfolioAudio = document.getElementById("portfolio-audio");
const workfieldAudio = document.getElementById("workfield-audio");
const pingSound = document.getElementById("ping-sound");
const introAudio = document.getElementById("intro-audio");
const clickSound = document.getElementById("click-sound");

const allSounds = [pingSound, clickSound, introAudio, headerAudio, portfolioAudio, workfieldAudio];

let mainSoundVolume = 0.5;

for (const audio of allAudioElements) {
    audio.volume = mainSoundVolume;
};

const isAnyAudioPlaying = () => {
    return allSounds.some((sound) => sound && !sound.paused && !sound.ended);
};

const playSound = (soundToPlay) => {
    if (!soundToPlay) return;
    if (orb && orb.isPaused) return;

    for (const sound of allSounds) {
        if (sound) {
            sound.pause();
            sound.currentTime = 0;
        }
    }
    return soundToPlay.play();
}

document.addEventListener("click", (event) => {
    const soundClone = clickSound.cloneNode();
    soundClone.play();

    const ripple = document.createElement("span");
    ripple.classList.add("click-ripple");
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;

    document.body.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
        ripple.remove();
    });
});

header?.addEventListener("mouseenter", () => {
    playSound(headerAudio);
});

portfolioLink?.addEventListener("mouseenter", () => {
    playSound(portfolioAudio);
});

workfieldLink?.addEventListener("mouseenter", () => {
    playSound(workfieldAudio);
});

window.addEventListener("DOMContentLoaded", () => {
    const startIntroSequence = () => {
        playSound(pingSound)?.catch(() => {
            document.addEventListener("click", () => {
                playSound(pingSound)?.catch(() => {});
                setTimeout(() => {
                    playSound(introAudio)?.catch(() => {});
                }, 800);
            }, { once: true });
        });

        setTimeout(() => {
            playSound(introAudio)?.catch(() => {});
        }, 800);
    };

    startIntroSequence();
});