const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let animationId;

// Physics settings
const config = {
    particleCount: 150,
    connectionDistance: 120,
    mouseRadius: 150,
    baseColor: 'rgba(171, 184, 195, ',
    velocityMultiplier: 0.5,
    minSize: 1,
    maxSize: 3,
};

// Mouse state
const mouse = {
    x: null,
    y: null,
    radius: config.mouseRadius
};

// Handle resize and high DPI displays
function initCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    // Scale context back down to CSS pixels
    ctx.scale(dpr, dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
}

// Track mouse movement
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// Clear mouse state when leaving window to prevent particles grouping at margins
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Update canvas on resize
window.addEventListener('resize', () => {
    initCanvas();
    initParticles();
});

class Particle {
    constructor() {
        // Random position within canvas initially based on window.innerWidth/Height since we scaled the context
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        
        // Random directional velocity
        this.vx = (Math.random() - 0.5) * config.velocityMultiplier;
        this.vy = (Math.random() - 0.5) * config.velocityMultiplier;
        
        // Random properties
        this.size = Math.random() * (config.maxSize - config.minSize) + config.minSize;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        
        // Slight opacity variation
        this.opacity = Math.random() * 0.4 + 0.1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `${config.baseColor}${this.opacity})`;
        ctx.fill();
    }

    update() {
        // Normal movement
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > window.innerWidth) this.vx *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.vy *= -1;

        // Mouse interaction (repel)
        if (mouse.x != null && mouse.y != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            // Vector calculation for repulsion
            if (distance < mouse.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = mouse.radius;
                const force = (maxDistance - distance) / maxDistance;
                const directionX = forceDirectionX * force * this.density;
                const directionY = forceDirectionY * force * this.density;

                // Move particle away from mouse
                this.x -= directionX;
                this.y -= directionY;
            }
        }
        
        this.draw();
    }
}

function initParticles() {
    particles = [];
    // Recalculate count based on screen size (less particles on mobile)
    const area = window.innerWidth * window.innerHeight;
    const dynamicCount = Math.floor(area / 10000); 
    const finalCount = Math.min(dynamicCount, config.particleCount);
    
    for (let i = 0; i < finalCount; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            // Connect nearby particles
            if (distance < config.connectionDistance) {
                const opacityValue = 1 - (distance / config.connectionDistance);
                ctx.beginPath();
                ctx.strokeStyle = `${config.baseColor}${opacityValue * 0.2})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
    
    // Connect to mouse if close enough
    if (mouse.x != null && mouse.y != null) {
        for (let i = 0; i < particles.length; i++) {
            let dx = mouse.x - particles[i].x;
            let dy = mouse.y - particles[i].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const opacityValue = 1 - (distance / mouse.radius);
                // Highlight connections near mouse
                ctx.beginPath();
                ctx.strokeStyle = `rgba(6, 147, 227, ${opacityValue * 0.4})`;
                ctx.lineWidth = 1.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    // Clear canvas for next frame with slight trail effect
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
    }
    
    connectParticles();
    animationId = requestAnimationFrame(animate);
}

// Boot up
window.onload = () => {
    initCanvas();
    initParticles();
    animate();
    
    // Counter animation for metrics
    const metrics = document.querySelectorAll('.metric-item .value');
    metrics.forEach(metric => {
        const target = parseInt(metric.innerText);
        if (target === 0 || metric.innerText.includes('%')) return; // Skip zero and percentage for simple setup
        
        let current = 0;
        const inc = target / 30; // 30 frames to complete
        const timer = setInterval(() => {
            current += inc;
            if (current >= target) {
                clearInterval(timer);
                metric.innerText = target;
            } else {
                metric.innerText = Math.round(current);
            }
        }, 30);
    });
};
