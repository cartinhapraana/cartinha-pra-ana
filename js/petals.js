// ======================================
// PETALS + STARS + HEARTS ANIMATION SYSTEM
// ======================================

const petalsCanvas = document.getElementById("petalsCanvas");
const petalsCtx = petalsCanvas.getContext("2d");

const hearts = [];

let w = 0;
let h = 0;

function resizePetalsCanvas() {
    w = petalsCanvas.width = window.innerWidth;
    h = petalsCanvas.height = window.innerHeight;
}

resizePetalsCanvas();
window.addEventListener("resize", resizePetalsCanvas);

class Heart {
    constructor() {
        this.x = Math.random() * w;
        this.y = h + 20;
        this.size = Math.random() * 12 + 6;
        this.speedY = -(Math.random() * 0.75 + 0.45);
        this.speedX = Math.random() * 0.4 - 0.2;
        this.rotation = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.life = 0;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += 0.007;
        this.life += 1;
        return this.y > -40 && this.life < 700;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(0, this.opacity - this.life * 0.0012);
        ctx.fillStyle = '#ff4d94';
        ctx.shadowColor = 'rgba(255, 80, 160, 0.85)';
        ctx.shadowBlur = 18;

        const block = this.size * 1.1;
        const grid = [
            [0, 1, 1, 0],
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [0, 1, 1, 0],
            [0, 0, 1, 0]
        ];

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                if (grid[row][col] === 1) {
                    ctx.fillRect((col - 2) * block, (row - 2) * block, block - 1, block - 1);
                }
            }
        }

        ctx.restore();
    }
}

function createHeart() {
    if (hearts.length < 16 && Math.random() > 0.45) hearts.push(new Heart());
}

setInterval(createHeart, 260);

function animatePetals() {
    petalsCtx.clearRect(0, 0, w, h);

    for (let i = hearts.length - 1; i >= 0; i--) {
        const heart = hearts[i];
        if (!heart.update()) hearts.splice(i, 1);
        else heart.draw(petalsCtx);
    }

    requestAnimationFrame(animatePetals);
}

animatePetals();

console.log("Heart animation system loaded");
