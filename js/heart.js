const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();

window.addEventListener("resize", resize);

const TEXT = "ANA";
const STEPS = 250;
const LAYERS = 4;

let pulse = 0;
let startTime = Date.now();
const FADE_IN_DURATION = 2000;

function heartX(t) {
    return 16 * Math.pow(Math.sin(t), 3);
}

function heartY(t) {
    return (
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t)
    );
}

function getLayerOpacity(layerIndex, elapsed) {
    const layerDelay = (layerIndex * FADE_IN_DURATION) / LAYERS;
    const layerStart = layerDelay;
    const layerEnd = layerStart + (FADE_IN_DURATION / 2);
    
    if (elapsed < layerStart) return 0;
    if (elapsed > layerEnd) return 1;
    
    return (elapsed - layerStart) / (layerEnd - layerStart);
}

function animate() {
    const elapsed = Date.now() - startTime;
    pulse += 0.03;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 60;

    const scale = 14 + Math.sin(pulse) * 1.2;

    ctx.font = "bold 12px 'Courier New', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw multiple layers with fade-in effect (cyberpunk style)
    for (let layer = 0; layer < LAYERS; layer++) {
        const layerScale = scale * (0.2 + (layer * 0.2));
        const layerOpacity = getLayerOpacity(layer, elapsed);
        
        for (let i = 0; i < STEPS; i++) {
            const t = (Math.PI * 2 / STEPS) * i;
            const x = heartX(t) * layerScale;
            const y = -heartY(t) * layerScale;

            const baseAlpha = 0.7 + Math.sin(pulse * 2 + i) * 0.3;
            const alpha = baseAlpha * layerOpacity;

            ctx.shadowColor = "#ff69b4";
            ctx.shadowBlur = 25 + (layer * 5);

            ctx.fillStyle = `rgba(255, 105, 180, ${alpha})`;
            ctx.fillText(TEXT, cx + x, cy + y);
        }
    }

    requestAnimationFrame(animate);
}

animate();
