// Falling petals (same as main site)
function createPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = 8;
    const petalShapes = [
        '50% 50% 50% 50% / 60% 60% 40% 40%',
        '80% 20% 80% 20% / 50% 50% 50% 50%',
        '60% 40% 60% 40% / 70% 30% 70% 30%',
    ];
    let keyframesCSS = '';
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = 8 + Math.random() * 10;
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const duration = 10 + Math.random() * 8;
        const shape = petalShapes[Math.floor(Math.random() * petalShapes.length)];
        const drift = (Math.random() - 0.5) * 80;
        keyframesCSS += `
            @keyframes thankFall-${i} {
                0% { transform: translateY(-20px) translateX(0) rotate(0deg); opacity: 0.8; }
                100% { transform: translateY(100vh) translateX(${drift}px) rotate(720deg); opacity: 0.2; }
            }
        `;
        petal.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: -20px;
            background: radial-gradient(ellipse, #f8d7e3 0%, #e8a0bf 50%, #c44d7a 100%);
            border-radius: ${shape};
            animation: thankFall-${i} ${duration}s linear ${delay}s infinite;
        `;
        container.appendChild(petal);
    }
    const styleSheet = document.createElement('style');
    styleSheet.textContent = keyframesCSS;
    document.head.appendChild(styleSheet);
}

// Floating hearts
function createHearts() {
    const container = document.getElementById('hearts-container');
    const symbols = ['❤️', '💕', '💗', '💝', '🌸'];
    function spawn() {
        const el = document.createElement('div');
        el.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            bottom: -50px;
            font-size: ${1 + Math.random() * 1.5}rem;
            animation: thankFloat 10s linear forwards;
        `;
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        container.appendChild(el);
        setTimeout(() => el.remove(), 12000);
    }
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes thankFloat {
            0% { transform: translateY(0) rotate(0deg); opacity: 0; }
            5% { opacity: 0.5; }
            95% { opacity: 0.5; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(floatStyle);
    setInterval(spawn, 3500);
    for (let i = 0; i < 2; i++) setTimeout(spawn, i * 600);
}

// Animated video sections - play when in view
function initThankVideos() {
    const videos = document.querySelectorAll('.thank-video');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.played) {
                entry.target.dataset.played = 'true';
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.35 });
    videos.forEach(v => observer.observe(v));
}

document.addEventListener('DOMContentLoaded', () => {
    createPetals();
    createHearts();
    initThankVideos();
});
