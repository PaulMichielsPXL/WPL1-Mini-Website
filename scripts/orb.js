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
        this.time = 0;

        // Instellingen die je later makkelijk kunt aanpassen (bijv. bij hover of audio)
        this.speed = 0.03;      // Snelheid van de beweging
        this.amplitude = 6;     // Hoe wild de golven bewegen

        // De verschillende kleurlagen van de bol
        this.waves = [
            { color: "rgba(59, 130, 246, 0.75)", offset: 0,   freq: 3 }, // Blauw
            { color: "rgba(168, 85, 247, 0.70)", offset: 2.1, freq: 4 }, // Paars
            { color: "rgba(6, 182, 212, 0.70)",  offset: 4.2, freq: 2 }, // Cyaan
            { color: "rgba(236, 72, 153, 0.55)", offset: 1.0, freq: 5 }  // Roze accent
        ];

        this.animate();
    }

    drawWave(wave) {
        const ctx = this.ctx;
        const points = 100; // Hoe hoger, hoe gladder de cirkel

        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
            const angle = (i / points) * Math.PI * 2;

            // Bereken een organische, vloeiende vervorming met sinus/cosinus
            const distortion =
                Math.sin(angle * wave.freq + this.time + wave.offset) * this.amplitude +
                Math.cos(angle * 2 - this.time * 1.5) * (this.amplitude * 0.5);

            const radius = this.baseRadius + distortion;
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
        // Maak het canvas leeg voor het volgende frame
        this.ctx.clearRect(0, 0, this.size, this.size);

        // 'lighter' zorgt dat overlappende kleuren optellen tot helder licht (Siri-effect!)
        this.ctx.globalCompositeOperation = "lighter";

        // Teken elke kleurlaag
        this.waves.forEach((wave) => this.drawWave(wave));

        // Reset blend mode & verhoog de tijd
        this.ctx.globalCompositeOperation = "source-over";
        this.time += this.speed;

        // Vraag het volgende vloeiende 60fps frame aan
        requestAnimationFrame(() => this.animate());
    }

    // HANDIGE UITBREIDINGSMETHODE: verander de energie van de bol
    setEnergy(amplitude, speed) {
        this.amplitude = amplitude;
        this.speed = speed;
    }
}

const orb = new AssistentOrb("assistent-orb");