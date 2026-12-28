// ===== স্মার্ট প্রিলোডার =====
const preloader = document.getElementById('preloader');
const hasSeenIntro = sessionStorage.getItem('portfolio_intro_seen') === 'true';

if (hasSeenIntro) {
    preloader.style.display = 'none';
    document.body.classList.remove('loading-active');
    reveal();
} else {
    let loadProgress = 0;
    const progressBar = document.getElementById('loaderProgress');
    const percentText = document.getElementById('loaderPercent');
    const loadInterval = setInterval(() => {
        loadProgress += Math.random() * 3.5 + 1.2;
        if (loadProgress >= 100) {
            loadProgress = 100;
            clearInterval(loadInterval);
            progressBar.style.width = '100%';
            percentText.innerText = '100%';
            setTimeout(() => preloader.classList.add('stage-dot'), 800);
            setTimeout(() => preloader.classList.add('stage-white'), 1600);
            setTimeout(() => {
                preloader.classList.add('stage-expose');
                document.body.classList.remove('loading-active');
                reveal();
            }, 3200);
            setTimeout(() => {
                preloader.style.display = 'none';
                sessionStorage.setItem('portfolio_intro_seen', 'true');
            }, 4500);
        } else {
            progressBar.style.width = loadProgress + '%';
            percentText.innerText = Math.floor(loadProgress) + '%';
        }
    }, 100);
}

// ===== কাস্টম কার্সর =====
const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (isDesktop) {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    document.addEventListener('mousemove', e => {
        cursorDot.style.left = e.clientX + 'px'; cursorDot.style.top = e.clientY + 'px';
        cursorRing.style.left = e.clientX + 'px'; cursorRing.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .card, select').forEach(el => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
}

// ===== থিম =====
const ALL_THEMES = ['theme-cyberpunk','theme-aurora','theme-crimson','theme-neon-mint','theme-solar-flare','theme-ocean-deep','theme-matrix-green','theme-royal-gold','theme-purple-haze','theme-arctic-ice'];
function changeTheme(theme) {
    document.body.classList.remove(...ALL_THEMES);
    document.body.classList.add('theme-' + theme);
    localStorage.setItem('portfolio_theme_mode', theme);
}

// ===== প্রজেক্ট ফিল্টার =====
function filterProjects(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#projectsGrid .project-card').forEach(card => {
        const cat = card.getAttribute('data-category');
        card.style.display = (category === 'all' || cat === category) ? 'flex' : 'none';
    });
}

// ===== কমান্ড প্যালেট =====
const cmdSections = ['About', 'Skills', 'Projects', 'Contact'];
function toggleCmd() {
    const cmd = document.getElementById('cmdPalette');
    if (!cmd) return;
    cmd.classList.toggle('open');
    if (cmd.classList.contains('open')) {
        document.getElementById('cmdInput').value = '';
        filterCmd();
        document.getElementById('cmdInput').focus();
    }
}
function filterCmd() {
    const q = document.getElementById('cmdInput').value.toLowerCase();
    const results = document.getElementById('cmdResults');
    results.innerHTML = '';
    cmdSections.filter(s => s.toLowerCase().includes(q)).forEach(s => {
        const div = document.createElement('div');
        div.className = 'cmd-item';
        div.innerText = '→ ' + s;
        div.onclick = () => {
            toggleCmd();
            document.getElementById(s.toLowerCase()).scrollIntoView({ behavior: 'smooth' });
        };
        results.appendChild(div);
    });
}
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); toggleCmd(); }
});

// ===== Reveal + Scroll Progress + Back to Top =====
const scrollProgress = document.getElementById('scrollProgress');
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = percent + '%';
    if (backToTopBtn) {
        if (scrollTop > 400) backToTopBtn.classList.add('show');
        else backToTopBtn.classList.remove('show');
    }
    reveal();
});

function reveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add('active');
    });
}
reveal();

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Share & Print =====
function sharePage() {
    const data = { title: 'Sharan Taj | Portfolio', text: 'Check out my portfolio!', url: 'https://sharantaj.podu.dev' };
    if (navigator.share) navigator.share(data).catch(() => {});
    else if (navigator.clipboard) {
        navigator.clipboard.writeText(data.url).then(() => showToast('🔗 Link copied!'));
    } else prompt('Copy this link:', data.url);
}
function printCV() { window.print(); }

function showToast(message) {
    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.cssText = `
        position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        color: #fff; padding: 12px 24px; border-radius: 30px;
        font-weight: 600; font-size: 0.95rem; z-index: 999999;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

// ===== 3D Tilt on cards =====
if (isDesktop) {
    document.querySelectorAll('.card').forEach(card => {
        card.onmousemove = e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            const centerX = rect.width / 2, centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        };
        card.onmouseleave = () => { card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`; };
    });
}

// ===== Particles =====
const canvas = document.getElementById('particles-js');
if (canvas) {
    const ctx = canvas.getContext('2d');
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    let particles = [];
    for (let k = 0; k < 70; k++) {
        particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, size: Math.random() * 2.5, speedX: Math.random() * 1 - 0.5, speedY: Math.random() * 1 - 0.5 });
    }
    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.speedX; p.y += p.speedY;
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            ctx.fillStyle = 'rgba(99, 102, 241, 0.4)';
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        });
    }
    animateParticles();
}

// ===== Restore saved settings =====
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('portfolio_theme_mode') || 'cyberpunk';
    changeTheme(savedTheme);
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = savedTheme;
});
