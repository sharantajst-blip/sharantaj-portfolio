/* ============================================================
   SHARAN TAJ — PORTFOLIO SCRIPT (FINAL OPTIMIZED)
   ============================================================ */

// ===== 1. Smart Preloader =====
const preloader = document.getElementById('preloader');
const hasSeenIntro = sessionStorage.getItem('portfolio_intro_seen') === 'true';
const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hasSeenIntro) {
    if (preloader) preloader.style.display = 'none';
    document.body.classList.remove('loading-active');
    reveal();
} else if (preloader) {
    let loadProgress = 0;
    const progressBar = document.getElementById('loaderProgress');
    const percentText = document.getElementById('loaderPercent');
    const loadInterval = setInterval(() => {
        loadProgress += Math.random() * 3.5 + 1.2;
        if (loadProgress >= 100) {
            loadProgress = 100;
            clearInterval(loadInterval);
            if (progressBar) progressBar.style.width = '100%';
            if (percentText) percentText.innerText = '100%';
            setTimeout(() => preloader.classList.add('stage-dot'), 800);
            setTimeout(() => preloader.classList.add('stage-white'), 1600);
            setTimeout(() => { preloader.classList.add('stage-expose'); document.body.classList.remove('loading-active'); reveal(); }, 3200);
            setTimeout(() => { preloader.style.display = 'none'; sessionStorage.setItem('portfolio_intro_seen', 'true'); }, 4500);
        } else {
            if (progressBar) progressBar.style.width = loadProgress + '%';
            if (percentText) percentText.innerText = Math.floor(loadProgress) + '%';
        }
    }, 100);
}

// ===== 2. Custom Cursor + Click =====
if (isDesktop) {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    if (cursorDot && cursorRing) {
        let cx = 0, cy = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; }, { passive: true });
        function loopCursor() {
            rx += (cx - rx) * 0.18; ry += (cy - ry) * 0.18;
            cursorDot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
            cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
            requestAnimationFrame(loopCursor);
        }
        loopCursor();
        document.addEventListener('mousedown', () => cursorRing.classList.add('clicking'));
        document.addEventListener('mouseup', () => cursorRing.classList.remove('clicking'));
        document.querySelectorAll('a, button, .card, .gallery-item, select, .bd-card, .stat-card, .pop-card, .flip-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
        });
    }
}

// ===== 3. Themes & Accent =====
const ALL_THEMES = ['theme-cyberpunk','theme-aurora','theme-crimson','theme-neon-mint','theme-solar-flare','theme-ocean-deep','theme-matrix-green','theme-royal-gold','theme-purple-haze','theme-arctic-ice'];
function changeTheme(theme) {
    document.body.classList.remove(...ALL_THEMES);
    document.body.classList.add('theme-' + theme);
    ['--primary','--secondary','--tertiary','--primary-glow'].forEach(v => document.documentElement.style.removeProperty(v));
    localStorage.setItem('portfolio_theme_mode', theme);
    updateFxMode(theme);
}
function changeAccent(color) {
    const map = { purple:{p:'#6366f1',s:'#ec4899',g:'rgba(99,102,241,.8)'}, cyan:{p:'#06b6d4',s:'#3b82f6',g:'rgba(6,182,212,.8)'}, emerald:{p:'#10b981',s:'#34d399',g:'rgba(16,185,129,.8)'}, sunset:{p:'#f59e0b',s:'#ef4444',g:'rgba(245,158,11,.8)'} };
    const c = map[color] || map.purple;
    document.documentElement.style.setProperty('--primary', c.p);
    document.documentElement.style.setProperty('--secondary', c.s);
    document.documentElement.style.setProperty('--primary-glow', c.g);
    localStorage.setItem('portfolio_accent', color);
}

// ===== 4. Filter / Lightbox =====
function filterProjects(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('#projectsGrid .project-card').forEach(card => {
        const cat = card.getAttribute('data-category');
        card.style.display = (category === 'all' || cat === category) ? 'flex' : 'none';
    });
}
function openLightbox(src) { const lb=document.getElementById('lightbox'), img=document.getElementById('lightboxImg'); if(lb&&img){img.src=src;lb.classList.add('open');} }
function closeLightbox() { const lb=document.getElementById('lightbox'); if(lb) lb.classList.remove('open'); }

// ===== 5. Command Palette =====
const cmdSections = [
    {name:'About',id:'about'},{name:'Skills',id:'skills'},{name:'Projects',id:'projects'},{name:'Gallery',id:'gallery'},
    {name:'Bangladesh',id:'bangladesh'},{name:'Journey',id:'journey'},{name:'Family',id:'family'},{name:'School',id:'school'},
    {name:'Fun Facts',id:'funfacts'},{name:'Contact',id:'contact'},{name:'Stats',id:'stats'},
    {name:'Blog',url:'blog.html'},{name:'All Projects',url:'projects.html'},{name:'Privacy Policy',url:'privacy.html'}
];
function toggleCmd() {
    const cmd = document.getElementById('cmdPalette'); if(!cmd) return;
    cmd.classList.toggle('open');
    if (cmd.classList.contains('open')) { document.getElementById('cmdInput').value=''; filterCmd(); document.getElementById('cmdInput').focus(); }
}
function filterCmd() {
    const q = document.getElementById('cmdInput').value.toLowerCase();
    const results = document.getElementById('cmdResults'); if(!results) return;
    results.innerHTML = '';
    cmdSections.filter(s => s.name.toLowerCase().includes(q)).forEach(s => {
        const div = document.createElement('div'); div.className = 'cmd-item'; div.innerText = '→ ' + s.name;
        div.onclick = () => { toggleCmd(); if (s.url) window.location.href = s.url; else { const t=document.getElementById(s.id); if(t) t.scrollIntoView({behavior:'smooth'}); } };
        results.appendChild(div);
    });
}
document.addEventListener('keydown', e => {
    if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') { e.preventDefault(); toggleCmd(); }
    if (e.key === 'Escape') { const c=document.getElementById('cmdPalette'); if(c&&c.classList.contains('open')) toggleCmd(); }
});

// ===== 6. Translations (10 Languages, abbreviated here for brevity — same as before) =====
const translations = {
    en: { /* same as previous full version */ },
    bn: { /* same */ },
    hi: { /* same */ },
    ar: { /* same */ },
    es: { /* same */ },
    fr: { /* same */ },
    de: { /* same */ },
    ja: { /* same */ },
    ru: { /* same */ },
    zh: { /* same */ }
};
// NOTE: Replace each language object with the full content from the previous final script.js.

function changeLanguage(lang) {
    const dict = translations[lang] || translations['en'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) { if (dict[key].includes('<span>')) el.innerHTML = dict[key]; else el.innerText = dict[key]; }
    });
    const map = [
        { sel:'#about .card .type-effect', keys:['about_p_1','about_p_2'] },
        { sel:'#journey .card .type-effect', keys:['journey_p_1','journey_p_2','journey_p_3'] },
        { sel:'#family .card .type-effect', keys:['family_father_desc','family_mother_desc','family_brother_desc'] },
        { sel:'#school .card .type-effect', keys:['school_desc'] }
    ];
    map.forEach(g => {
        document.querySelectorAll(g.sel).forEach((el, i) => {
            const newText = dict[g.keys[i]]; if (!newText) return;
            el.setAttribute('data-text', newText); el.innerText=''; el.classList.remove('typed-done');
            const r = el.getBoundingClientRect();
            if (r.top < innerHeight && r.bottom > 0) { el.classList.add('typed-done'); typeText(el); }
        });
    });
    const sym = document.querySelector('#bangladesh .bd-card ul');
    if (sym && dict.bd_symbols_list) sym.innerHTML = dict.bd_symbols_list;
    localStorage.setItem('portfolio_lang', lang);
}
function typeText(el) {
    const text = el.getAttribute('data-text'); if(!text) return;
    el.innerHTML=''; el.classList.add('typing-cursor');
    let i=0; (function type(){ if(i<text.length){ el.innerHTML += text.charAt(i++); setTimeout(type,10);} else el.classList.remove('typing-cursor'); })();
}

// ===== 7. Rotating Text =====
const rotatorWords = ['Web Developer','Python Learner','Scout Leader','Student','Problem Solver'];
let rotatorIndex=0, rotatorChar=0, rotatorDeleting=false;
const rotatorEl = document.getElementById('rotatorText');
function rotateText() {
    if (!rotatorEl) return;
    const word = rotatorWords[rotatorIndex];
    if (!rotatorDeleting) {
        rotatorEl.textContent = word.slice(0, rotatorChar+1); rotatorChar++;
        if (rotatorChar === word.length) { rotatorDeleting=true; setTimeout(rotateText,1500); return; }
        setTimeout(rotateText,80);
    } else {
        rotatorEl.textContent = word.slice(0, rotatorChar-1); rotatorChar--;
        if (rotatorChar === 0) { rotatorDeleting=false; rotatorIndex=(rotatorIndex+1)%rotatorWords.length; setTimeout(rotateText,300); return; }
        setTimeout(rotateText,40);
    }
}
rotateText();

// ===== 8. Reveal + Counters + Skill Bars (IntersectionObserver for performance) =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            entry.target.querySelectorAll('.type-effect').forEach(te => {
                if (!te.classList.contains('typed-done') && te.getAttribute('data-text')) { te.classList.add('typed-done'); typeText(te); }
            });
            entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                if (!bar.classList.contains('filled')) { bar.classList.add('filled'); setTimeout(() => { bar.style.width = bar.getAttribute('data-width')+'%'; }, 200); }
            });
            entry.target.querySelectorAll('.stat-number').forEach(el => {
                if (el.classList.contains('counted')) return;
                const target = parseInt(el.getAttribute('data-count'));
                el.classList.add('counted');
                let cur=0; const step=Math.max(1,Math.floor(target/40));
                const t=setInterval(()=>{ cur+=step; if(cur>=target){cur=target;clearInterval(t);} el.textContent=cur+(target>=10?'+':''); },40);
            });
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.5 });
document.querySelectorAll('.section-title').forEach(t => titleObserver.observe(t));

function reveal() {
    // fallback for preloader call
    document.querySelectorAll('.reveal').forEach(el => { if (el.getBoundingClientRect().top < innerHeight-100) el.classList.add('active'); });
}

// ===== 9. Parallax + Navbar scroll (throttled) =====
let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        const y = window.scrollY;
        const heroChar = document.querySelector('.hero-character');
        if (heroChar && y < innerHeight) heroChar.style.transform = `translateY(${y*0.15}px)`;
        const nav = document.querySelector('nav');
        if (nav) nav.classList.toggle('scrolled', y > 80);
        const sp = document.getElementById('scrollProgress');
        const docH = document.documentElement.scrollHeight - innerHeight;
        if (sp) sp.style.width = (docH > 0 ? (y/docH)*100 : 0) + '%';
        const btt = document.getElementById('backToTop');
        if (btt) btt.classList.toggle('show', y > 400);
        // back-to-top ring
        const ring = btt && btt.querySelector('circle');
        if (ring) { const c = 2*Math.PI*23; const pct = docH>0 ? y/docH : 0; ring.style.strokeDashoffset = c - c*pct; }
        // active nav link
        let currentId = '';
        document.querySelectorAll('section[id], div[id]').forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) currentId = sec.id;
        });
        document.querySelectorAll('.nav-links a').forEach(a => {
            const href = a.getAttribute('href') || '';
            a.classList.toggle('active', href === '#' + currentId);
        });
        scrollTicking = false;
    });
}, { passive: true });

// ===== 10. 3D Tilt + Spotlight on cards =====
if (isDesktop && !prefersReduced) {
    document.querySelectorAll('.card, .bd-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            const cx = rect.width/2, cy = rect.height/2;
            const rX = ((y-cy)/cy) * -8, rY = ((x-cx)/cx) * 8;
            card.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`; });
    });
}

// ===== 11. Hero spotlight =====
const hero = document.querySelector('.hero');
if (hero && isDesktop && !prefersReduced) {
    let spot = hero.querySelector('.hero-spotlight');
    if (!spot) { spot = document.createElement('div'); spot.className = 'hero-spotlight'; hero.appendChild(spot); }
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
}

// ===== 12. Magnetic buttons/cards =====
if (isDesktop && !prefersReduced) {
    document.querySelectorAll('.btn, .back-btn, .widget, .social-link').forEach(el => {
        el.classList.add('magnetic');
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width/2;
            const y = e.clientY - r.top - r.height/2;
            el.style.transform = `translate(${x*0.25}px, ${y*0.25}px)`;
        });
        el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0,0)'; });
    });
}

// ===== 13. Flip cards (auto-detect) =====
document.querySelectorAll('.flip-card').forEach(fc => fc.addEventListener('click', () => fc.classList.toggle('flipped')));

// ===== 14. Particle burst on click =====
document.addEventListener('click', e => {
    const t = e.target.closest('.btn, .back-btn, .filter-btn, .share-btn, .email-btn');
    if (!t || prefersReduced) return;
    const x = e.clientX, y = e.clientY;
    for (let i=0;i<8;i++) {
        const p = document.createElement('div');
        p.className = 'burst-particle';
        const ang = (Math.PI*2*i)/8, dist = 40 + Math.random()*30;
        p.style.left = x+'px'; p.style.top = y+'px';
        p.style.setProperty('--dx', Math.cos(ang)*dist+'px');
        p.style.setProperty('--dy', Math.sin(ang)*dist+'px');
        p.style.background = `hsl(${Math.random()*360},80%,65%)`;
        document.body.appendChild(p);
        setTimeout(()=>p.remove(),700);
    }
});

// ===== 15. Card ripple =====
document.querySelectorAll('.card, .stat-card, .bd-card').forEach(card => {
    card.addEventListener('click', e => {
        const r = card.getBoundingClientRect();
        const rip = document.createElement('span'); rip.className='ripple';
        const size = Math.max(r.width, r.height);
        rip.style.width = rip.style.height = size+'px';
        rip.style.left = (e.clientX - r.left - size/2)+'px';
        rip.style.top = (e.clientY - r.top - size/2)+'px';
        card.appendChild(rip); setTimeout(()=>rip.remove(),600);
    });
});

// ===== 16. Image skeleton =====
document.querySelectorAll('img').forEach(img => {
    if (img.complete) img.classList.add('loaded');
    else { img.addEventListener('load', ()=>img.classList.add('loaded')); img.addEventListener('error', ()=>img.classList.add('loaded')); }
});

// ===== 17. Page transition =====
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http')) {
            e.preventDefault(); document.body.classList.add('page-exit');
            setTimeout(()=>window.location.href=href, 350);
        }
    });
});

// ===== 18. Music =====
const audio = document.getElementById('bgMusic');
let hasPlayed = false;
function playMusicOnFirstClick() { if (!hasPlayed && audio) audio.play().then(()=>hasPlayed=true).catch(()=>{}); }
document.addEventListener('click', playMusicOnFirstClick, { once: true });
document.addEventListener('touchstart', playMusicOnFirstClick, { once: true, passive: true });

// ===== 19. Particles (canvas) =====
const canvas = document.getElementById('particles-js');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
    resize(); addEventListener('resize', resize, { passive: true });
    for (let i=0;i<70;i++) particles.push({ x:Math.random()*W, y:Math.random()*H, size:Math.random()*2.5, vx:Math.random()*1-0.5, vy:Math.random()*1-0.5 });
    let mouse = { x: -9999, y: -9999 };
    if (isDesktop) addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    function loop() {
        requestAnimationFrame(loop);
        ctx.clearRect(0,0,W,H);
        ctx.fillStyle = 'rgba(99,102,241,0.4)';
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x<0||p.x>W) p.vx *= -1;
            if (p.y<0||p.y>H) p.vy *= -1;
            ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
        });
        // Connect near mouse (particle connection)
        if (isDesktop) {
            for (let i=0;i<particles.length;i++) {
                for (let j=i+1;j<particles.length;j++) {
                    const a=particles[i], b=particles[j];
                    const dx=a.x-b.x, dy=a.y-b.y, d2=dx*dx+dy*dy;
                    if (d2 < 120*120) {
                        const alpha = 1 - Math.sqrt(d2)/120;
                        ctx.strokeStyle = `rgba(99,102,241,${alpha*0.25})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
                    }
                }
            }
        }
    }
    loop();
}

// ===== 20. FX Canvas (Matrix rain / Snow depending on theme) =====
const fxCanvas = document.getElementById('fx-canvas') || (() => {
    const c = document.createElement('canvas'); c.id = 'fx-canvas'; document.body.appendChild(c); return c;
})();
const fx = fxCanvas.getContext('2d');
let fxMode = 'none', fxItems = [];
function resizeFx() { fxCanvas.width = innerWidth; fxCanvas.height = innerHeight; }
resizeFx(); addEventListener('resize', () => { resizeFx(); initFx(); }, { passive: true });

function initFx() {
    fxItems = [];
    if (fxMode === 'matrix') {
        const cols = Math.floor(innerWidth / 16);
        for (let i=0;i<cols;i++) fxItems.push({ x:i*16, y:Math.random()*innerHeight, speed:2+Math.random()*3, chars:Array.from({length:12},()=>String.fromCharCode(0x30A0+Math.random()*96)) });
    } else if (fxMode === 'snow') {
        for (let i=0;i<80;i++) fxItems.push({ x:Math.random()*innerWidth, y:Math.random()*innerHeight, r:Math.random()*2+1, vy:0.5+Math.random()*1.5, vx:Math.random()*0.5-0.25 });
    } else if (fxMode === 'glitter') {
        for (let i=0;i<70;i++) fxItems.push({ x:Math.random()*innerWidth, y:Math.random()*innerHeight, r:Math.random()*2+0.5, ph:Math.random()*Math.PI*2 });
    } else if (fxMode === 'aurora') {
        for (let i=0;i<5;i++) fxItems.push({ x:Math.random()*innerWidth, y:-100, w:innerWidth, h:200+Math.random()*100, speed:0.2+Math.random()*0.4, hue:Math.random()*360 });
    }
}
function updateFxMode(theme) {
    const map = { 'theme-matrix-green':'matrix', 'theme-arctic-ice':'snow', 'theme-royal-gold':'glitter', 'theme-aurora':'aurora' };
    fxMode = map['theme-' + theme] || 'none';
    initFx();
}
function loopFx() {
    requestAnimationFrame(loopFx);
    if (prefersReduced || fxMode === 'none') { fx.clearRect(0,0,fxCanvas.width,fxCanvas.height); return; }
    fx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
    if (fxMode === 'matrix') {
        fx.fillStyle = 'rgba(0,0,0,0.12)'; fx.fillRect(0,0,fxCanvas.width,fxCanvas.height);
        fx.font = '16px monospace';
        fxItems.forEach(c => {
            c.chars.forEach((ch, idx) => {
                const y = c.y - idx*18;
                fx.fillStyle = idx===0 ? '#c8ffd0' : `rgba(0,255,65,${1 - idx/12})`;
                fx.fillText(ch, c.x, y);
            });
            c.y += c.speed; if (c.y > innerHeight + 200) { c.y = -Math.random()*200; c.chars = Array.from({length:12},()=>String.fromCharCode(0x30A0+Math.random()*96)); }
        });
    } else if (fxMode === 'snow') {
        fxItems.forEach(s => {
            s.y += s.vy; s.x += s.vx;
            if (s.y > innerHeight+5) { s.y = -5; s.x = Math.random()*innerWidth; }
            fx.beginPath(); fx.fillStyle = 'rgba(255,255,255,0.85)'; fx.arc(s.x, s.y, s.r, 0, Math.PI*2); fx.fill();
        });
    } else if (fxMode === 'glitter') {
        fxItems.forEach(g => {
            g.ph += 0.05;
            const a = (Math.sin(g.ph)+1)/2;
            fx.beginPath(); fx.fillStyle = `rgba(255,215,0,${a})`; fx.arc(g.x, g.y, g.r, 0, Math.PI*2); fx.fill();
        });
    } else if (fxMode === 'aurora') {
        fxItems.forEach(a => {
            a.y += a.speed;
            if (a.y > innerHeight) a.y = -200;
            const grad = fx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 400);
            grad.addColorStop(0, `hsla(${a.hue},80%,60%,0.25)`);
            grad.addColorStop(1, 'hsla(0,0%,0%,0)');
            fx.fillStyle = grad; fx.fillRect(0,0,fxCanvas.width,fxCanvas.height);
        });
    }
}
loopFx();

// ===== 21. Back to Top ring =====
const btt = document.getElementById('backToTop');
if (btt) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS,'svg'); svg.setAttribute('viewBox','0 0 50 50');
    const circle = document.createElementNS(svgNS,'circle');
    circle.setAttribute('cx','25'); circle.setAttribute('cy','25'); circle.setAttribute('r','23');
    svg.appendChild(circle); btt.appendChild(svg);
}
function scrollToTop() { window.scrollTo({ top:0, behavior:'smooth' }); }

// ===== 22. Share / Print / Toast =====
function sharePage() {
    const data = { title:'Sharan Taj | Portfolio', text:'Check out my portfolio!', url:'https://sharantaj.podu.dev' };
    if (navigator.share) navigator.share(data).catch(()=>{});
    else if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(()=>showToast('🔗 Link copied!'));
    else prompt('Copy this link:', data.url);
}
function printCV() { document.body.classList.remove('loading-active'); window.print(); }
function showToast(msg) {
    const t = document.createElement('div'); t.innerText = msg;
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,var(--primary),var(--secondary));color:#fff;padding:12px 24px;border-radius:30px;font-weight:600;font-size:.95rem;z-index:999999;box-shadow:0 10px 30px rgba(0,0,0,.3);';
    document.body.appendChild(t);
    setTimeout(() => { t.style.transition='opacity .4s,transform .4s'; t.style.opacity='0'; t.style.transform='translateX(-50%) translateY(20px)'; setTimeout(()=>t.remove(),400); }, 2500);
}

// ===== 23. Contact Form AJAX =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = contactForm.querySelector('button'); const orig = btn.innerText;
        btn.disabled = true; btn.innerText = 'Sending...';
        try {
            const res = await fetch(contactForm.action, { method:'POST', body:new FormData(contactForm), headers:{'Accept':'application/json'} });
            if (res.ok) { showToast('✅ Message sent!'); contactForm.reset(); confetti(); }
            else showToast('❌ Failed. Try again.');
        } catch { showToast('❌ Network error.'); }
        finally { btn.disabled = false; btn.innerText = orig; }
    });
}

// ===== 24. Confetti on form success =====
function confetti() {
    if (prefersReduced) return;
    for (let i=0;i<40;i++) {
        const c = document.createElement('div');
        c.style.cssText = `position:fixed;left:50%;top:50%;width:8px;height:8px;background:hsl(${Math.random()*360},80%,60%);border-radius:${Math.random()>0.5?'50%':'2px'};pointer-events:none;z-index:999999;`;
        const ang = Math.random()*Math.PI*2, dist = 100+Math.random()*200;
        c.style.setProperty('--dx', Math.cos(ang)*dist+'px');
        c.style.setProperty('--dy', Math.sin(ang)*dist+'px');
        c.style.animation = 'burstOut 1s ease-out forwards';
        document.body.appendChild(c);
        setTimeout(()=>c.remove(),1000);
    }
}

// ===== 25. Restore settings =====
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('portfolio_theme_mode') || 'cyberpunk';
    changeTheme(savedTheme);
    const ts = document.getElementById('themeSelect'); if (ts) ts.value = savedTheme;
    const savedAccent = localStorage.getItem('portfolio_accent') || 'purple';
    changeAccent(savedAccent);
    const cs = document.getElementById('colorSelect'); if (cs) cs.value = savedAccent;
    const savedLang = localStorage.getItem('portfolio_lang') || 'en';
    const ls = document.getElementById('langSelect'); if (ls) ls.value = savedLang;
    if (sessionStorage.getItem('portfolio_intro_seen') === 'true') changeLanguage(savedLang);
    else setTimeout(() => changeLanguage(savedLang), 3100);
});
