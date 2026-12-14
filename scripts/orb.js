class AssistentOrb {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext("2d");

        // Scherpe weergave op Retina / HD-schermen
        const dpr = window.devicePixelRatio || 1;
        this.size = 180;
        this.canvas.width = this.size * dpr;
        this.canvas.height = this.size * dpr;
        this.ctx.scale(dpr, dpr);

        this.center = this.size / 2;
        this.baseRadius = 60;

        this.currentRadius = 60;
        this.targetRadius = 60;
        
        this.speed = 0.03;
        this.targetSpeed = 0.03;

        this.amplitude = 6;
        this.targetAmplitude = 6;

        this.time = 0;
        this.isPaused = localStorage.getItem("orbPaused") === "true";

        this.activeWaves = [
            { color: "rgba(59, 130, 246, 0.75)", offset: 0,   freq: 3 }, // Blauw
            { color: "rgba(168, 85, 247, 0.70)", offset: 2.1, freq: 4 }, // Paars
            { color: "rgba(6, 182, 212, 0.70)",  offset: 4.2, freq: 2 }, // Cyaan
            { color: "rgba(236, 72, 153, 0.55)", offset: 1.0, freq: 5 }  // Roze accent
        ];

        this.pausedWaves = [
            { color: "rgba(156, 163, 175, 0.6)", offset: 0,   freq: 3 },
            { color: "rgba(107, 114, 128, 0.6)", offset: 2.1, freq: 4 },
            { color: "rgba(209, 213, 219, 0.5)", offset: 4.2, freq: 2 },
            { color: "rgba(75, 85, 99, 0.5)",    offset: 1.0, freq: 5 }
        ];

        if (this.isPaused) {
            this.waves = this.pausedWaves;
            this.canvas.style.filter = "drop-shadow(0 0 10px rgba(156, 163, 175, 0.3))";
            this.amplitude = 0;
            this.targetAmplitude = 0;
            this.speed = 0;
            this.targetSpeed = 0;
        } else {
            this.waves = this.activeWaves;
            this.canvas.style.filter = "drop-shadow(0 0 20px rgba(59, 130, 246, 0.35))";
        }

        this.canvas.addEventListener("click", () => this.togglePause());

        this.animate();
    }

    togglePause() {
        this.isPaused = !this.isPaused;

        localStorage.setItem("orbPaused", this.isPaused);

        if (this.isPaused) {
            this.waves = this.pausedWaves;
            this.canvas.style.filter = "drop-shadow(0 0 10px rgba(156, 163, 175, 0.3))";
        } else {
            this.waves = this.activeWaves;
            this.canvas.style.filter = "drop-shadow(0 0 20px rgba(59, 130, 246, 0.35))";
        }
    }

    drawWave(wave) {
        const ctx = this.ctx;
        const points = 100;

        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
            const angle = (i / points) * Math.PI * 2;

            const distortion =
                Math.sin(angle * wave.freq + this.time + wave.offset) * this.amplitude +
                Math.cos(angle * 2 - this.time * 1.5) * (this.amplitude * 0.5);

            const radius = this.currentRadius + distortion;
            const x = this.center + Math.cos(angle) * radius;
            const y = this.center + Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();

        ctx.fillStyle = wave.color;
        ctx.fill();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.size, this.size);

        this.ctx.globalCompositeOperation = "lighter";

        this.waves.forEach((wave) => this.drawWave(wave));

        this.ctx.globalCompositeOperation = "source-over";
        
        let playing = false;

        if (this.isPaused) {
            this.targetAmplitude = 0;
            this.targetSpeed = 0;
            this.targetRadius = this.baseRadius;
        } else {
            const playing = typeof isAnyAudioPlaying === "function" && isAnyAudioPlaying();
            if (playing) {
                this.setEnergy(9, 0.08, 60);
            } else {
                this.resetEnergy();
            }
        }

        const smoothFactor = playing ? 0.06 : 0.03;
        this.amplitude += (this.targetAmplitude - this.amplitude) * smoothFactor;
        this.speed += (this.targetSpeed - this.speed) * smoothFactor;
        this.currentRadius += (this.targetRadius - this.currentRadius) * smoothFactor;
        this.time += this.speed;

        requestAnimationFrame(() => this.animate());
    }

    setEnergy(amplitude, speed, radius = 68) {
        if (!this.isPaused) {
            this.amplitude = amplitude;
            this.speed = speed;
            this.currentRadius = radius;
        }
    }

    resetEnergy() {
        this.amplitude = 6;
        this.speed = 0.03;
        this.currentRadius = this.baseRadius;
    }
}

const orb = new AssistentOrb("assistent-orb");