// ===== Falling Petals Animation =====
function createPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = 10;

    const petalShapes = [
        '50% 50% 50% 50% / 60% 60% 40% 40%', // rose petal
        '80% 20% 80% 20% / 50% 50% 50% 50%',
        '60% 40% 60% 40% / 70% 30% 70% 30%',
    ];

    let keyframesCSS = '';

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';

        const size = 8 + Math.random() * 12;
        const left = Math.random() * 100;
        const delay = Math.random() * 8;
        const duration = 18 + Math.random() * 6;
        const shape = petalShapes[Math.floor(Math.random() * petalShapes.length)];
        const drift = (Math.random() - 0.5) * 100;

        keyframesCSS += `
            @keyframes fallPetal-${i} {
                0% { transform: translateY(-20px) translateX(0) rotate(0deg); opacity: 0.8; }
                100% { transform: translateY(100vh) translateX(${drift}px) rotate(720deg); opacity: 0.2; }
            }
        `;

        petal.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: -20px;
            border-radius: ${shape};
            animation: fallPetal-${i} ${duration}s linear ${delay}s infinite;
        `;

        container.appendChild(petal);
    }

    const styleSheet = document.createElement('style');
    styleSheet.textContent = keyframesCSS;
    document.head.appendChild(styleSheet);
}

// ===== Floating Hearts =====
function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartSymbols = ['❤️', '💕', '💗', '🌸', '🌺'];
    
    function spawnHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        heart.style.cssText = `
            left: ${Math.random() * 100}%;
            bottom: -50px;
            font-size: ${1 + Math.random() * 2}rem;
            animation: floatHeart ${8 + Math.random() * 6}s linear 0s forwards;
        `;

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 15000);
    }

    setInterval(spawnHeart, 4000);
    for (let i = 0; i < 2; i++) {
        setTimeout(spawnHeart, i * 800);
    }
}

// ===== Scroll-triggered Visibility =====
function initScrollAnimations() {
    const sections = document.querySelectorAll('.love-story, .love-graph-section, .gallery, .valentine-message, .bouquet-thanks');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => observer.observe(section));
}

// ===== Animated Love Videos =====
function initAnimatedVideos() {
    const video1 = document.querySelector('.love-video-1');
    const video2 = document.querySelector('.love-video-2');
    const video3 = document.querySelector('.love-video-3');

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.played) {
                entry.target.dataset.played = 'true';
                playVideoAnimation(entry.target);
            }
        });
    }, { threshold: 0.4 });

    if (video1) videoObserver.observe(video1);
    if (video2) videoObserver.observe(video2);
    if (video3) videoObserver.observe(video3);
}

function playVideoAnimation(videoSection) {
    const lines = videoSection.querySelectorAll('.animated-line');
    const phrase = videoSection.querySelector('.animated-phrase');
    const sub = videoSection.querySelector('.animated-sub');
    const heart = videoSection.querySelector('.big-heart');
    const quote = videoSection.querySelector('.animated-quote');
    const quoteSub = videoSection.querySelector('.animated-quote-sub');

    if (lines.length > 0) {
        lines.forEach((line, i) => {
            setTimeout(() => line.classList.add('visible'), i * 600);
        });
    }
    if (heart) {
        heart.classList.add('visible');
        if (phrase) setTimeout(() => phrase.classList.add('visible'), 400);
        if (sub) setTimeout(() => sub.classList.add('visible'), 900);
    } else if (phrase) {
        phrase.classList.add('visible');
        if (sub) setTimeout(() => sub.classList.add('visible'), 600);
    }
    if (quote) {
        quote.classList.add('visible');
        if (quoteSub) setTimeout(() => quoteSub.classList.add('visible'), 700);
    }
}

// ===== Gallery Image Fallback =====
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.onerror = function() {
        this.style.background = 'linear-gradient(135deg, #f8d7e3 0%, #e8a0bf 100%)';
        this.style.minHeight = '280px';
        this.alt = 'Our precious moments';
    };
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createPetals();
    createHearts();
    initScrollAnimations();
    initAnimatedVideos();
});
