// Canvas Background with floating emojis and mouse interaction
const canvas = document.getElementById('emoji-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let explosions = [];
const particleCount = 80;
const backgroundEmojis = ['😂', '❤️', '🔥', '✨', '🍎', '🐱', '🎈', '🍕', '🚀', '🌈', '🌟', '🎵', '🍒', '🌻', '🎉', '🍔', '🍦', '🚗', '✈️', '🏔️', '💡', '🎮', '🍩', '🍣', '🚲', '⚡', '💎', '🦄', '🌮', '🪐'];
window.backgroundEmojis = backgroundEmojis; // Expose to global scope for filtering

// Sound effect for burst - soothing chime
const burstSound = new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'], // Very short, soothing gentle chime
    volume: 0.4
});

let targetMouseX = 0;
let targetMouseY = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class EmojiParticle {
    constructor() {
        this.reset();
        this.y = Math.random() * height;
    }

    reset() {
        this.emoji = backgroundEmojis[Math.floor(Math.random() * backgroundEmojis.length)];
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.size = Math.random() * 20 + 20; // 20 to 40
        this.speedY = -(Math.random() * 1 + 0.5);
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.isDead = false;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        // Removed hover burst check - handled by click listener now

        // Parallax
        const dx = targetMouseX - (width / 2);
        const depth = this.size / 40;
        this.x -= dx * 0.0005 * depth;

        if (this.y < -50 || this.x < -50 || this.x > width + 50) {
            this.reset();
        }
    }

    burst() {
        if (this.isDead) return;
        this.isDead = true;
        
        // Play soothing sound
        burstSound.play();
        
        createExplosion(this.x, this.y, this.emoji);
        setTimeout(() => this.reset(), 100); // Reset after a small delay
    }

    draw() {
        if (this.isDead) return;
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `${this.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
    }
}

class ExplosionParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 6 + 3;
        this.speedX = (Math.random() - 0.5) * 15;
        this.speedY = (Math.random() - 0.5) * 15;
        this.gravity = 0.15;
        this.friction = 0.95;
        this.opacity = 1;
        this.life = 1.0;
        this.decay = Math.random() * 0.02 + 0.015;
    }

    update() {
        this.speedX *= this.friction;
        this.speedY *= this.friction;
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.opacity = Math.max(0, this.life);
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function createExplosion(x, y, emoji) {
    const colors = ['#FFD700', '#FF6347', '#00FA9A', '#1E90FF', '#FF00FF', '#FF4500'];
    const count = 40;
    for (let i = 0; i < count; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        explosions.push(new ExplosionParticle(x, y, color));
    }
}

function init() {
    resize();
    window.addEventListener('resize', resize);
    
    // Track mouse for parallax
    window.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    });

    // Handle Burst on Click
    window.addEventListener('mousedown', (e) => {
        // Check all particles for collision with click
        for (const particle of particles) {
            if (!particle.isDead) {
                const dist = Math.hypot(particle.x - e.clientX, particle.y - e.clientY);
                // Size threshold for clicking (making it slightly easier to click)
                if (dist < particle.size * 0.8) {
                    particle.burst();
                    break; // Burst one per click
                }
            }
        }
    });

    for (let i = 0; i < particleCount; i++) {
        particles.push(new EmojiParticle());
    }
    animate();
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const particle of particles) {
        particle.update();
        particle.draw();
    }

    for (let i = explosions.length - 1; i >= 0; i--) {
        const expl = explosions[i];
        expl.update();
        expl.draw();
        if (expl.life <= 0) {
            explosions.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

init();
