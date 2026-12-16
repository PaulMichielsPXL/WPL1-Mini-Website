const header = document.querySelector("header");
const portfolioLink = document.querySelector("#portfolio-link");
const workfieldLink = document.querySelector("#workfield-link");
const projectsLink = document.querySelector("#projects-link");

const allAudioElements = document.querySelectorAll("audio");
const headerAudio = document.querySelector("#header-audio");
const portfolioAudio = document.querySelector("#portfolio-audio");
const projectsAudio = document.querySelector("#projects-audio");
const workfieldAudio = document.querySelector("#workfield-audio");
const pingSound = document.querySelector("#ping-sound");
const introAudio = document.querySelector("#intro-audio");
const clickSound = document.querySelector("#click-sound");

const allSounds = [pingSound, clickSound, introAudio, headerAudio, portfolioAudio, projectsAudio, workfieldAudio];

let mainSoundVolume = 0.5;

for (const audio of allAudioElements) {
    audio.volume = mainSoundVolume;
};

const updateHeaderScroll = () => {
    if (!header) return;

    if (window.scrollY > 10) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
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

projectsLink?.addEventListener("mouseenter", () => {
    playSound(projectsAudio);
})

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

window.addEventListener("scroll", updateHeaderScroll);
window.addEventListener("DOMContentLoaded", updateHeaderScroll);