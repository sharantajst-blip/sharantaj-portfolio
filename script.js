/* ============================================================
   SHARAN TAJ — PORTFOLIO SCRIPT (FINAL)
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
            if (progressBar) progressBar.style.width = loadProgress + '%';
            if (percentText) percentText.innerText = Math.floor(loadProgress) + '%';
        }
    }, 100);
}

// ===== 2. Custom Cursor (smooth rAF + click + hover) =====
if (isDesktop) {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    if (cursorDot && cursorRing) {
        let cx = 0, cy = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; }, { passive: true });
        (function loopCursor() {
            rx += (cx - rx) * 0.18;
            ry += (cy - ry) * 0.18;
            cursorDot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
            cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
            requestAnimationFrame(loopCursor);
        })();
        document.addEventListener('mousedown', () => cursorRing.classList.add('clicking'));
        document.addEventListener('mouseup', () => cursorRing.classList.remove('clicking'));
        document.querySelectorAll('a, button, .card, .gallery-item, select, .bd-card, .stat-card, .pop-card, .flip-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
        });
    }
}

// ===== 3. Themes & Accent =====
const ALL_THEMES = [
    'theme-cyberpunk','theme-aurora','theme-crimson','theme-neon-mint',
    'theme-solar-flare','theme-ocean-deep','theme-matrix-green',
    'theme-royal-gold','theme-purple-haze','theme-arctic-ice'
];

function changeTheme(theme) {
    document.body.classList.remove(...ALL_THEMES);
    document.body.classList.add('theme-' + theme);
    ['--primary','--secondary','--tertiary','--primary-glow'].forEach(v =>
        document.documentElement.style.removeProperty(v)
    );
    localStorage.setItem('portfolio_theme_mode', theme);
    if (typeof updateFxMode === 'function') updateFxMode(theme);
}

function changeAccent(color) {
    const map = {
        purple:  { p:'#6366f1', s:'#ec4899', g:'rgba(99,102,241,0.8)' },
        cyan:    { p:'#06b6d4', s:'#3b82f6', g:'rgba(6,182,212,0.8)' },
        emerald: { p:'#10b981', s:'#34d399', g:'rgba(16,185,129,0.8)' },
        sunset:  { p:'#f59e0b', s:'#ef4444', g:'rgba(245,158,11,0.8)' }
    };
    const c = map[color] || map.purple;
    document.documentElement.style.setProperty('--primary', c.p);
    document.documentElement.style.setProperty('--secondary', c.s);
    document.documentElement.style.setProperty('--primary-glow', c.g);
    localStorage.setItem('portfolio_accent', color);
}

// ===== 4. Project Filter / Lightbox =====
function filterProjects(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('#projectsGrid .project-card').forEach(card => {
        const cat = card.getAttribute('data-category');
        card.style.display = (category === 'all' || cat === category) ? 'flex' : 'none';
    });
}
function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    if (lb && img) { img.src = src; lb.classList.add('open'); }
}
function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) lb.classList.remove('open');
}

// ===== 5. Command Palette =====
const cmdSections = [
    { name:'About', id:'about' },{ name:'Skills', id:'skills' },{ name:'Projects', id:'projects' },
    { name:'Gallery', id:'gallery' },{ name:'Bangladesh', id:'bangladesh' },{ name:'Journey', id:'journey' },
    { name:'Family', id:'family' },{ name:'School', id:'school' },{ name:'Fun Facts', id:'funfacts' },
    { name:'Contact', id:'contact' },{ name:'Stats', id:'stats' },
    { name:'Blog', url:'blog.html' },{ name:'All Projects', url:'projects.html' },{ name:'Privacy Policy', url:'privacy.html' }
];
function toggleCmd() {
    const cmd = document.getElementById('cmdPalette'); if (!cmd) return;
    cmd.classList.toggle('open');
    if (cmd.classList.contains('open')) {
        document.getElementById('cmdInput').value = '';
        filterCmd();
        document.getElementById('cmdInput').focus();
    }
}
function filterCmd() {
    const q = document.getElementById('cmdInput').value.toLowerCase();
    const results = document.getElementById('cmdResults'); if (!results) return;
    results.innerHTML = '';
    cmdSections.filter(s => s.name.toLowerCase().includes(q)).forEach(s => {
        const div = document.createElement('div');
        div.className = 'cmd-item';
        div.innerText = '→ ' + s.name;
        div.onclick = () => {
            toggleCmd();
            if (s.url) window.location.href = s.url;
            else { const t = document.getElementById(s.id); if (t) t.scrollIntoView({ behavior:'smooth' }); }
        };
        results.appendChild(div);
    });
}
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); toggleCmd(); }
    if (e.key === 'Escape') {
        const c = document.getElementById('cmdPalette');
        if (c && c.classList.contains('open')) toggleCmd();
    }
});

// ===== 6. Translations (10 Languages) =====
const translations = {
    en: {
        nav_about:"About", nav_skills:"Skills", nav_projects:"Projects", nav_gallery:"Gallery",
        nav_bangladesh:"Bangladesh", nav_journey:"Journey", nav_family:"Family", nav_school:"School",
        nav_contact:"Contact", nav_blog:"Blog", nav_projects_page:"All Projects",
        hero_subtitle:"Class 9 Student & Web Developer",
        hero_title:"Hi, I am <span>Sharan Taj.</span>",
        hero_desc:"I live in Mirzapur, Tangail. I like making websites and small apps. Right now I am learning HTML, CSS, JavaScript and Python.",
        btn_explore:"See My Work", btn_feed:"Contact Me",
        about_title:"About <span>Me</span>", about_h3_1:"Who am I?",
        about_p_1:"I am 15 years old. I study in Class 9 (Science) at Mirzapur Govt. S.K. Pilot Model High School. I live in Mirzapur, Tangail with my family. I started learning coding because I wanted to know how websites actually work. These days I spend my free time building small projects and learning new things.",
        about_h3_2:"Scout Leader",
        about_p_2:"I am a Patrol Leader in Bangladesh Scouts. Being a scout taught me to be disciplined, to help others, and to work with a team. I also like to guide my younger friends when they need help.",
        skills_title:"My <span>Skills</span>", projects_title:"My <span>Projects</span>", gallery_title:"My <span>Gallery</span>",
        journey_title:"My <span>Journey</span>", journey_h3_1:"The Beginning",
        journey_p_1:"I started coding when I first opened a code editor and wrote a simple HTML heading. Seeing my own text on a page felt amazing. From then on I kept learning little by little.",
        journey_h3_2:"Continuous Learning",
        journey_p_2:"I try to learn something new every week — a new CSS trick, a small Python script, or just a better way to write clean code. Coding challenges and small projects help me improve.",
        journey_h3_3:"Future Goals",
        journey_p_3:"My goal is to become a good software engineer. I want to build apps that actually help people — maybe for students, or for my own town. For now, I am focusing on my studies and building small things step by step.",
        family_title:"My <span>Family</span>", family_father:"Father",
        family_father_desc:"My father, Sohel Mohsin, always supports me. He encourages me to learn new things and never stops believing in me.",
        family_mother:"Mother",
        family_mother_desc:"My mother, Fahmida Taj, is the kindest person I know. She takes care of everything at home and always prays for me.",
        family_brother:"Brother",
        family_brother_desc:"My younger brother, Shayan Taj, is my best friend. We play together, fight sometimes, and share everything.",
        school_title:"My <span>Education</span>",
        school_name:"Mirzapur Govt. S.K. Pilot Model High School",
        school_desc:"My school was established in 1915. It is one of the oldest schools in Tangail. I feel proud to be a student here. The teachers are helpful and the environment is friendly for learning.",
        school_btn:"🌐 Visit School Website →",
        contact_title:"Let's <span>Connect</span>",
        contact_desc:"If you want to say hi or ask something, just send me an email. I reply as soon as I can.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 Sharan Taj.",
        bd_title:"🇧🇩 <span>Bangladesh</span>", bd_history_title:"History & Independence",
        bd_history_text:"Bangladesh became independent in 1971 after a nine-month war. The Language Movement in 1952 and the March 7 speech in 1971 were important steps. Around 3 million people gave their lives for this country. We celebrate Victory Day on December 16.",
        bd_symbols_title:"National Symbols", bd_culture_title:"Culture & People",
        bd_culture_text:"Bangladesh is mostly Bengali, but more than 50 small ethnic groups also live here, like Chakma, Marma, Garo and Santal. We celebrate Pahela Baishakh, Eid, Durga Puja, Buddha Purnima and Christmas together. That is what makes our country special.",
        bd_geography_title:"Geography & Climate",
        bd_geography_text:"Bangladesh is in South Asia, with an area of about 147,570 square km. It has India, Myanmar and the Bay of Bengal around it. The Tropic of Cancer passes through the middle. We have six seasons and a tropical monsoon climate.",
        bd_links_title:"Useful Links",
        bd_symbols_list:`<li><strong>Flower:</strong> Water Lily (Shapla)</li>
<li><strong>Fruit:</strong> Jackfruit</li>
<li><strong>Fish:</strong> Hilsa</li>
<li><strong>Bird:</strong> Magpie Robin (Doyel)</li>
<li><strong>Animal:</strong> Royal Bengal Tiger</li>
<li><strong>Song:</strong> "Amar Sonar Bangla"</li>`,
        stats_title:"My <span>Numbers</span>",
        stat_age:"Years Old", stat_projects:"Projects Built", stat_skills:"Skills Learned",
        stat_themes:"Themes Available", stat_langs:"Languages",
        bd_places_title:"Famous Places",
        funfacts_title:"Fun <span>Facts</span>",
        fun_h3_1:"Night Coder", fun_p_1:"I love coding late at night when everything is quiet. That's when my best ideas come.",
        fun_h3_2:"Music Lover", fun_p_2:"I listen to music while coding. It helps me focus and keeps my mood fresh.",
        fun_h3_3:"Book Reader", fun_p_3:"I enjoy reading science and technology books. Learning something new every day is my habit.",
        fun_h3_4:"Football Fan", fun_p_4:"I love playing football with my friends. It keeps me active and teaches teamwork."
    },
    bn: {
        nav_about:"পরিচিতি", nav_skills:"দক্ষতা", nav_projects:"প্রজেক্ট", nav_gallery:"গ্যালারি",
        nav_bangladesh:"বাংলাদেশ", nav_journey:"যাত্রা", nav_family:"পরিবার", nav_school:"বিদ্যালয়",
        nav_contact:"যোগাযোগ", nav_blog:"ব্লগ", nav_projects_page:"সব প্রজেক্ট",
        hero_subtitle:"নবম শ্রেণীর শিক্ষার্থী ও ওয়েব ডেভেলপার",
        hero_title:"হ্যালো, আমি <span>শরণ তাজ।</span>",
        hero_desc:"আমি মির্জাপুর, টাঙ্গাইলে থাকি। ওয়েবসাইট আর ছোট অ্যাপ বানাতে ভালোবাসি। এখন HTML, CSS, JavaScript আর Python শিখছি।",
        btn_explore:"আমার কাজ দেখো", btn_feed:"যোগাযোগ করো",
        about_title:"আমার <span>পরিচিতি</span>", about_h3_1:"আমি কে?",
        about_p_1:"আমার বয়স ১৫ বছর। আমি মির্জাপুর সরকারি এস.কে. পাইলট মডেল উচ্চ বিদ্যালয়ে নবম শ্রেণীতে (বিজ্ঞান) পড়ি। পরিবারের সাথে মির্জাপুর, টাঙ্গাইলে থাকি। কোডিং শেখা শুরু করেছি কারণ জানতে চেয়েছিলাম ওয়েবসাইট আসলে কীভাবে কাজ করে। এখন ফ্রি সময়ে ছোট প্রজেক্ট বানাই আর নতুন জিনিস শিখি।",
        about_h3_2:"স্কাউট লিডার",
        about_p_2:"আমি বাংলাদেশ স্কাউটসের পেট্রোল লিডার। স্কাউটিং আমাকে শৃঙ্খলা, অন্যদের সাহায্য করা আর দলে কাজ করা শিখিয়েছে। ছোট বন্ধুরা সাহায্য চাইলে আমি পাশে থাকি।",
        skills_title:"আমার <span>দক্ষতা</span>", projects_title:"আমার <span>প্রজেক্ট</span>", gallery_title:"আমার <span>গ্যালারি</span>",
        journey_title:"আমার <span>যাত্রা</span>", journey_h3_1:"শুরু",
        journey_p_1:"প্রথমবার কোড এডিটর খুলে একটা HTML হেডিং লিখেছিলাম। নিজের লেখা পেজে দেখে ভালো লেগেছিল। তারপর থেকে একটু একটু করে শিখছি।",
        journey_h3_2:"নিরন্তর শেখা",
        journey_p_2:"প্রতি সপ্তাহে নতুন কিছু শেখার চেষ্টা করি — নতুন CSS ট্রিক, ছোট Python স্ক্রিপ্ট, বা পরিষ্কার কোড লেখার উপায়। ছোট প্রজেক্ট আর চ্যালেঞ্জ আমাকে এগিয়ে নেয়।",
        journey_h3_3:"ভবিষ্যতের লক্ষ্য",
        journey_p_3:"আমার লক্ষ্য ভালো সফটওয়্যার ইঞ্জিনিয়ার হওয়া। এমন অ্যাপ বানাতে চাই যা মানুষের কাজে লাগে — হয়তো শিক্ষার্থীদের জন্য, বা আমার শহরের জন্য। এখন পড়াশোনা আর ছোট ছোট কাজ করে এগোচ্ছি।",
        family_title:"আমার <span>পরিবার</span>", family_father:"বাবা",
        family_father_desc:"আমার বাবা সোহেল মহসিন সবসময় আমাকে সমর্থন করেন। নতুন কিছু শিখতে উৎসাহ দেন আর আমার ওপর ভরসা রাখেন।",
        family_mother:"মা",
        family_mother_desc:"আমার মা ফাহমিদা তাজ সবচেয়ে দয়ালু মানুষ। সংসারের সবকিছু সামলান আর আমার জন্য দোয়া করেন।",
        family_brother:"ভাই",
        family_brother_desc:"আমার ছোট ভাই শয়ণ তাজ আমার সেরা বন্ধু। একসাথে খেলি, মাঝে মাঝে ঝগড়া করি, আর সবকিছু শেয়ার করি।",
        school_title:"আমার <span>শিক্ষা</span>",
        school_name:"মির্জাপুর সরকারি এস.কে. পাইলট মডেল উচ্চ বিদ্যালয়",
        school_desc:"আমার স্কুল ১৯১৫ সালে প্রতিষ্ঠিত। টাঙ্গাইলের সবচেয়ে পুরনো স্কুলগুলোর একটি। এখানে পড়ি বলে গর্ব হয়। শিক্ষকরা সহায়ক আর পড়ার পরিবেশ ভালো।",
        school_btn:"🌐 স্কুলের ওয়েবসাইটে যান →",
        contact_title:"যোগাযোগ <span>করুন</span>",
        contact_desc:"হাই বলতে বা কিছু জিজ্ঞেস করতে চাইলে ইমেইল করো। যত দ্রুত পারি উত্তর দিই।",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© ২০২৬ শরণ তাজ।",
        bd_title:"🇧🇩 <span>বাংলাদেশ</span>", bd_history_title:"ইতিহাস ও স্বাধীনতা",
        bd_history_text:"১৯৭১ সালে নয় মাসের যুদ্ধের পর বাংলাদেশ স্বাধীন হয়। ১৯৫২ সালের ভাষা আন্দোলন আর ১৯৭১ সালের ৭ই মার্চের ভাষণ ছিল গুরুত্বপূর্ণ ধাপ। প্রায় ৩০ লাখ মানুষ জীবন দিয়েছেন এই দেশের জন্য। ১৬ ডিসেম্বর আমরা বিজয় দিবস পালন করি।",
        bd_symbols_title:"জাতীয় প্রতীক", bd_culture_title:"সংস্কৃতি ও মানুষ",
        bd_culture_text:"বাংলাদেশ মূলত বাঙালি, তবে এখানে চাকমা, মারমা, গারো, সাঁওতালসহ ৫০টিরও বেশি ছোট নৃগোষ্ঠী বাস করে। পহেলা বৈশাখ, ঈদ, দুর্গাপূজা, বুদ্ধ পূর্ণিমা আর বড়দিন আমরা একসাথে পালন করি। এটাই আমাদের দেশকে বিশেষ করে তুলেছে।",
        bd_geography_title:"ভূগোল ও জলবায়ু",
        bd_geography_text:"বাংলাদেশ দক্ষিণ এশিয়ায়, আয়তন প্রায় ১,৪৭,৫৭০ বর্গকিলোমিটার। চারপাশে ভারত, মিয়ানমার আর বঙ্গোপসাগর। কর্কটক্রান্তি রেখা মাঝখান দিয়ে গেছে। এখানে ছয়টি ঋতু আর ক্রান্তীয় মৌসুমী জলবায়ু।",
        bd_links_title:"দরকারি লিংক",
        bd_symbols_list:`<li><strong>ফুল:</strong> শাপলা</li>
<li><strong>ফল:</strong> কাঁঠাল</li>
<li><strong>মাছ:</strong> ইলিশ</li>
<li><strong>পাখি:</strong> দোয়েল</li>
<li><strong>প্রাণী:</strong> রয়েল বেঙ্গল টাইগার</li>
<li><strong>গান:</strong> "আমার সোনার বাংলা"</li>`,
        stats_title:"আমার <span>সংখ্যা</span>",
        stat_age:"বছর বয়স", stat_projects:"প্রজেক্ট তৈরি", stat_skills:"দক্ষতা শেখা",
        stat_themes:"থিম উপলব্ধ", stat_langs:"ভাষা",
        bd_places_title:"বিখ্যাত স্থান",
        funfacts_title:"মজার <span>তথ্য</span>",
        fun_h3_1:"নাইট কোডার", fun_p_1:"রাতে যখন সব শান্ত থাকে তখন কোড করতে ভালো লাগে। তখনই সেরা আইডিয়া আসে।",
        fun_h3_2:"সংগীত প্রেমী", fun_p_2:"কোড করার সময় গান শুনি। এতে মনোযোগ বাড়ে আর মুড ভালো থাকে।",
        fun_h3_3:"বই পড়ুয়া", fun_p_3:"বিজ্ঞান ও প্রযুক্তির বই পড়তে ভালো লাগে। প্রতিদিন নতুন কিছু শেখা আমার অভ্যাস।",
        fun_h3_4:"ফুটবল ভক্ত", fun_p_4:"বন্ধুদের সাথে ফুটবল খেলতে ভালো লাগে। এটা আমাকে সক্রিয় রাখে আর teamwork শেখায়।"
    },
    hi: {
        nav_about:"परिचय", nav_skills:"कौशल", nav_projects:"प्रोजेक्ट्स", nav_gallery:"गैलरी",
        nav_bangladesh:"बांग्लादेश", nav_journey:"यात्रा", nav_family:"परिवार", nav_school:"स्कूल",
        nav_contact:"संपर्क", nav_blog:"ब्लॉग", nav_projects_page:"सभी प्रोजेक्ट",
        hero_subtitle:"कक्षा 9 छात्र और वेब डेवलपर",
        hero_title:"हैलो, मैं <span>शरण ताज हूँ।</span>",
        hero_desc:"मैं मिर्जापुर, टांगाइल में रहता हूँ। वेबसाइट और छोटे ऐप बनाना पसंद है। अभी HTML, CSS, JavaScript और Python सीख रहा हूँ।",
        btn_explore:"मेरा काम देखें", btn_feed:"संपर्क करें",
        about_title:"मेरे <span>बारे में</span>", about_h3_1:"मैं कौन हूँ?",
        about_p_1:"मैं 15 साल का हूँ। मिर्जापुर सरकारी स्कूल में कक्षा 9 (विज्ञान) में पढ़ता हूँ। परिवार के साथ मिर्जापुर, टांगाइल में रहता हूँ। कोडिंग सीखना शुरू किया क्योंकि जानना था वेबसाइट कैसे काम करती है।",
        about_h3_2:"स्काउट लीडर",
        about_p_2:"मैं बांग्लादेश स्काउट्स में पेट्रोल लीडर हूँ। स्काउटिंग ने अनुशासन, दूसरों की मदद और टीम में काम करना सिखाया।",
        skills_title:"मेरे <span>कौशल</span>", projects_title:"मेरे <span>प्रोजेक्ट्स</span>", gallery_title:"मेरी <span>गैलरी</span>",
        journey_title:"मेरी <span>यात्रा</span>", journey_h3_1:"शुरुआत",
        journey_p_1:"पहली बार कोड एडिटर खोलकर HTML हेडिंग लिखा था। अपना लिखा पेज देखकर अच्छा लगा। तब से धीरे-धीरे सीख रहा हूँ।",
        journey_h3_2:"निरंतर सीखना",
        journey_p_2:"हर हफ्ते कुछ नया सीखने की कोशिश करता हूँ — नया CSS ट्रिक, छोटा Python स्क्रिप्ट, या साफ कोड लिखने का तरीका।",
        journey_h3_3:"भविष्य के लक्ष्य",
        journey_p_3:"मेरा लक्ष्य अच्छा सॉफ्टवेयर इंजीनियर बनना है। ऐसे ऐप बनाना चाहता हूँ जो लोगों के काम आएँ। अभी पढ़ाई और छोटे काम करके आगे बढ़ रहा हूँ।",
        family_title:"मेरा <span>परिवार</span>", family_father:"पिता",
        family_father_desc:"मेरे पिता सोहेल महसीन हमेशा मेरा साथ देते हैं। नई चीजें सीखने के लिए प्रोत्साहित करते हैं।",
        family_mother:"माता",
        family_mother_desc:"मेरी माँ फहमीदा ताज सबसे दयालु इंसान हैं। घर का सब कुछ संभालती हैं और मेरे लिए दुआ करती हैं।",
        family_brother:"भाई",
        family_brother_desc:"मेरा छोटा भाई शयान ताज मेरा सबसे अच्छा दोस्त है। साथ खेलते हैं, कभी झगड़ते हैं, सब शेयर करते हैं।",
        school_title:"मेरी <span>शिक्षा</span>",
        school_name:"मिर्जापुर सरकारी एस.के. पायलट मॉडल हाई स्कूल",
        school_desc:"मेरा स्कूल 1915 में बना था। टांगाइल के सबसे पुराने स्कूलों में से एक। यहाँ पढ़कर गर्व होता है। शिक्षक सहायक हैं और माहौल अच्छा है।",
        school_btn:"🌐 स्कूल वेबसाइट देखें →",
        contact_title:"संपर्क <span>करें</span>",
        contact_desc:"हैलो कहना है या कुछ पूछना है? ईमेल करें। जल्दी जवाब देता हूँ।",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 शरण ताज।",
        bd_title:"🇧🇩 <span>बांग्लादेश</span>", bd_history_title:"इतिहास और स्वतंत्रता",
        bd_history_text:"1971 में नौ महीने के युद्ध के बाद बांग्लादेश स्वतंत्र हुआ। 1952 का भाषा आंदोलन और 1971 का 7 मार्च भाषण महत्वपूर्ण थे। लगभग 30 लाख लोगों ने जान दी। 16 दिसंबर को विजय दिवस मनाते हैं।",
        bd_symbols_title:"राष्ट्रीय प्रतीक", bd_culture_title:"संस्कृति और लोग",
        bd_culture_text:"बांग्लादेश मुख्यतः बंगाली है, लेकिन यहाँ 50 से ज्यादा छोटे समूह भी रहते हैं। पहेला बैशाख, ईद, दुर्गा पूजा, बुद्ध पूर्णिमा और क्रिसमस सब मिलकर मनाते हैं।",
        bd_geography_title:"भूगोल और जलवायु",
        bd_geography_text:"बांग्लादेश दक्षिण एशिया में है, क्षेत्रफल लगभग 1,47,570 वर्ग किमी। चारों ओर भारत, म्यांमार और बंगाल की खाड़ी। कर्क रेखा बीच से गुजरती है। छह ऋतुएँ और मानसूनी जलवायु।",
        bd_links_title:"उपयोगी लिंक",
        bd_symbols_list:`<li><strong>फूल:</strong> कुमुदिनी (शापला)</li>
<li><strong>फल:</strong> कटहल</li>
<li><strong>मछली:</strong> हिल्सा (इलिश)</li>
<li><strong>पक्षी:</strong> मैग्पाई रॉबिन (दोयेल)</li>
<li><strong>पशु:</strong> रॉयल बंगाल टाइगर</li>
<li><strong>गीत:</strong> "अमार सोनार बांग्ला"</li>`,
        stats_title:"मेरे <span>आंकड़े</span>",
        stat_age:"साल की उम्र", stat_projects:"बनाए प्रोजेक्ट", stat_skills:"सीखे कौशल",
        stat_themes:"उपलब्ध थीम", stat_langs:"भाषाएँ",
        bd_places_title:"प्रसिद्ध स्थान",
        funfacts_title:"मजेदार <span>तथ्य</span>",
        fun_h3_1:"नाइट कोडर", fun_p_1:"रात में जब सब शांत होता है तब कोड करना अच्छा लगता है। तभी सबसे अच्छे विचार आते हैं।",
        fun_h3_2:"संगीत प्रेमी", fun_p_2:"कोड करते समय संगीत सुनता हूँ। इससे ध्यान बढ़ता है और मूड अच्छा रहता है।",
        fun_h3_3:"पुस्तक प्रेमी", fun_p_3:"विज्ञान और तकनीक की किताबें पढ़ना पसंद है। रोज कुछ नया सीखना मेरी आदत है।",
        fun_h3_4:"फुटबॉल प्रशंसक", fun_p_4:"दोस्तों के साथ फुटबॉल खेलना पसंद है। यह मुझे सक्रिय रखता है और टीमवर्क सिखाता है।"
    },
    ar: {
        nav_about:"من أنا", nav_skills:"مهارات", nav_projects:"المشاريع", nav_gallery:"معرض الصور",
        nav_bangladesh:"بنغلاديش", nav_journey:"رحلة", nav_family:"عائلة", nav_school:"مدرسة",
        nav_contact:"اتصال", nav_blog:"مدونة", nav_projects_page:"كل المشاريع",
        hero_subtitle:"طالب في الصف التاسع ومطور ويب",
        hero_title:"مرحباً، أنا <span>شاران تاج.</span>",
        hero_desc:"أعيش في ميرزابور، تانغيل. أحب بناء المواقع والتطبيقات الصغيرة. أتعلم حالياً HTML و CSS و JavaScript و Python.",
        btn_explore:"شاهد أعمالي", btn_feed:"تواصل معي",
        about_title:"عن <span>نفسي</span>", about_h3_1:"من أنا؟",
        about_p_1:"عمري 15 عاماً. أدرس في الصف التاسع (العلوم) بمدرسة ميرزابور. أعيش مع عائلتي في ميرزابور، تانغيل. بدأت تعلم البرمجة لأنني أردت معرفة كيف تعمل المواقع.",
        about_h3_2:"قائد كشافة",
        about_p_2:"أنا قائد دورية في كشافة بنغلاديش. علمتني الكشافة الانضباط ومساعدة الآخرين والعمل الجماعي.",
        skills_title:" <span>مهاراتي</span>", projects_title:" <span>مشاريعي</span>", gallery_title:" <span>معرضي</span>",
        journey_title:" <span>رحلتي</span>", journey_h3_1:"البداية",
        journey_p_1:"بدأت عندما فتحت محرر الأكواد وكتبت أول عنوان HTML. رؤية نصي على الصفحة كانت رائعة. من ذلك اليوم أتعلم شيئاً فشيئاً.",
        journey_h3_2:"التعلم المستمر",
        journey_p_2:"أحاول تعلم شيء جديد كل أسبوع — حيلة CSS جديدة، سكربت Python صغير، أو طريقة أفضل لكتابة الكود.",
        journey_h3_3:"أهداف المستقبل",
        journey_p_3:"هدفي أن أصبح مهندس برمجيات جيداً. أريد بناء تطبيقات تفيد الناس. حالياً أركز على دراستي والمشاريع الصغيرة.",
        family_title:" <span>عائلتي</span>", family_father:"الأب",
        family_father_desc:"والدي سوهيل محسن يدعمني دائماً. يشجعني على تعلم أشياء جديدة ويثق بي.",
        family_mother:"الأم",
        family_mother_desc:"والدتي فحميدة تاج هي أطيب إنسان أعرفه. تهتم بكل شيء في البيت وتدعو لي.",
        family_brother:"الأخ",
        family_brother_desc:"أخي الصغير شايان تاج هو أفضل صديق لي. نلعب معاً ونتشارك كل شيء.",
        school_title:" <span>تعليمي</span>",
        school_name:"مدرسة ميرزابور الثانوية",
        school_desc:"تأسست مدرستي عام 1915. من أقدم مدارس تانغيل. أفتخر بالدراسة هنا. المعلمون متعاونون والبيئة جيدة.",
        school_btn:"🌐 زيارة موقع المدرسة →",
        contact_title:"دعنا <span>نتواصل</span>",
        contact_desc:"تريد أن تقول مرحباً أو تسأل شيئاً؟ أرسل لي بريداً. سأرد بأسرع ما يمكن.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 شاران تاج.",
        bd_title:"🇧🇩 <span>بنغلاديش</span>", bd_history_title:"التاريخ والاستقلال",
        bd_history_text:"استقلت بنغلاديش عام 1971 بعد حرب تسعة أشهر. حركة اللغة 1952 وخطاب 7 مارس 1971 كانت خطوات مهمة. ضحى حوالي 3 ملايين شخص بحياتهم. نحتفل بيوم النصر في 16 ديسمبر.",
        bd_symbols_title:"الرموز الوطنية", bd_culture_title:"الثقافة والناس",
        bd_culture_text:"بنغلاديش أغلبها بنغالي، لكن يعيش فيها أكثر من 50 مجموعة عرقية صغيرة. نحتفل معاً ببويلا بيشاك والعيد ودورغا بوجا وبوذا بورنيما وعيد الميلاد.",
        bd_geography_title:"الجغرافيا والمناخ",
        bd_geography_text:"بنغلاديش في جنوب آسيا، مساحتها حوالي 147,570 كم². يحيط بها الهند وميانمار وخليج البنغال. يمر مدار السرطان من المنتصف. ستة فصول ومناخ موسمي استوائي.",
        bd_links_title:"روابط مفيدة",
        bd_symbols_list:`<li><strong>الزهرة:</strong> زنبق الماء (شابلا)</li>
<li><strong>الفاكهة:</strong> الجاك فروت</li>
<li><strong>السمكة:</strong> إيليش (هيلسا)</li>
<li><strong>الطائر:</strong> العقعق (دويل)</li>
<li><strong>الحيوان:</strong> النمر البنغالي الملكي</li>
<li><strong>النشيد:</strong> "أمار سونار بانغلا"</li>`,
        stats_title:" <span>أرقامي</span>",
        stat_age:"سنة", stat_projects:"مشاريع مبنية", stat_skills:"مهارات متعلمة",
        stat_themes:"ثيمات متاحة", stat_langs:"لغات",
        bd_places_title:"أماكن شهيرة",
        funfacts_title:"حقائق <span>ممتعة</span>",
        fun_h3_1:"مبرمج ليلي", fun_p_1:"أحب البرمجة في وقت متأخر من الليل عندما يكون كل شيء هادئاً. حينها تأتي أفضل أفكاري.",
        fun_h3_2:"محب للموسيقى", fun_p_2:"أستمع إلى الموسيقى أثناء البرمجة. تساعدني على التركيز وتحافظ على مزاجي.",
        fun_h3_3:"قارئ كتب", fun_p_3:"أستمتع بقراءة كتب العلوم والتكنولوجيا. تعلم شيء جديد كل يوم هو عادتي.",
        fun_h3_4:"مشجع كرة قدم", fun_p_4:"أحب لعب كرة القدم مع أصدقائي. تبقي نشيطاً وتعلم العمل الجماعي."
    },
    es: {
        nav_about:"Acerca", nav_skills:"Habilidades", nav_projects:"Proyectos", nav_gallery:"Galería",
        nav_bangladesh:"Bangladesh", nav_journey:"Viaje", nav_family:"Familia", nav_school:"Escuela",
        nav_contact:"Contacto", nav_blog:"Blog", nav_projects_page:"Todos los proyectos",
        hero_subtitle:"Estudiante de 9º grado y desarrollador web",
        hero_title:"Hola, soy <span>Sharan Taj.</span>",
        hero_desc:"Vivo en Mirzapur, Tangail. Me gusta hacer sitios web y pequeñas apps. Ahora estoy aprendiendo HTML, CSS, JavaScript y Python.",
        btn_explore:"Ver mi trabajo", btn_feed:"Contáctame",
        about_title:"Sobre <span>Mí</span>", about_h3_1:"¿Quién soy?",
        about_p_1:"Tengo 15 años. Estudio 9º grado (Ciencias) en la escuela de Mirzapur. Vivo con mi familia en Mirzapur, Tangail. Empecé a programar porque quería saber cómo funcionan los sitios web.",
        about_h3_2:"Líder Scout",
        about_p_2:"Soy Líder de Patrulla en Bangladesh Scouts. El escultismo me enseñó disciplina, a ayudar a los demás y a trabajar en equipo.",
        skills_title:"Mis <span>Habilidades</span>", projects_title:"Mis <span>Proyectos</span>", gallery_title:"Mi <span>Galería</span>",
        journey_title:"Mi <span>Viaje</span>", journey_h3_1:"El Comienzo",
        journey_p_1:"Empecé cuando abrí un editor de código y escribí un título HTML. Ver mi texto en una página fue increíble. Desde entonces aprendo poco a poco.",
        journey_h3_2:"Aprendizaje Continuo",
        journey_p_2:"Intento aprender algo nuevo cada semana — un truco de CSS, un pequeño script de Python o una forma más limpia de escribir código.",
        journey_h3_3:"Metas Futuras",
        journey_p_3:"Mi meta es ser un buen ingeniero de software. Quiero crear apps que ayuden a la gente. Por ahora me concentro en mis estudios y proyectos pequeños.",
        family_title:"Mi <span>Familia</span>", family_father:"Padre",
        family_father_desc:"Mi padre, Sohel Mohsin, siempre me apoya. Me anima a aprender cosas nuevas y confía en mí.",
        family_mother:"Madre",
        family_mother_desc:"Mi madre, Fahmida Taj, es la persona más amable que conozco. Cuida todo en casa y reza por mí.",
        family_brother:"Hermano",
        family_brother_desc:"Mi hermano menor, Shayan Taj, es mi mejor amigo. Jugamos juntos, peleamos a veces y compartimos todo.",
        school_title:"Mi <span>Educación</span>",
        school_name:"Escuela Secundaria Mirzapur",
        school_desc:"Mi escuela fue fundada en 1915. Es una de las más antiguas de Tangail. Estoy orgulloso de estudiar aquí. Los profesores son amables y el ambiente es bueno.",
        school_btn:"🌐 Visitar Escuela →",
        contact_title:"Vamos a <span>Conectar</span>",
        contact_desc:"¿Quieres saludar o preguntar algo? Envíame un correo. Respondo lo antes posible.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 Sharan Taj.",
        bd_title:"🇧🇩 <span>Bangladesh</span>", bd_history_title:"Historia e Independencia",
        bd_history_text:"Bangladesh se independizó en 1971 tras nueve meses de guerra. El Movimiento Lingüístico de 1952 y el discurso del 7 de marzo de 1971 fueron pasos importantes. Unos 3 millones de personas dieron su vida. Celebramos el Día de la Victoria el 16 de diciembre.",
        bd_symbols_title:"Símbolos Nacionales", bd_culture_title:"Cultura y Gente",
        bd_culture_text:"Bangladesh es mayormente bengalí, pero también viven más de 50 grupos étnicos pequeños. Celebramos juntos Pahela Baishakh, Eid, Durga Puja, Buddha Purnima y Navidad.",
        bd_geography_title:"Geografía y Clima",
        bd_geography_text:"Bangladesh está en el sur de Asia, con unos 147,570 km². Limita con India, Myanmar y la Bahía de Bengala. El Trópico de Cáncer pasa por el medio. Seis estaciones y clima monzónico tropical.",
        bd_links_title:"Enlaces Útiles",
        bd_symbols_list:`<li><strong>Flor:</strong> Nenúfar (Shapla)</li>
<li><strong>Fruta:</strong> Jackfruit</li>
<li><strong>Pez:</strong> Hilsa</li>
<li><strong>Ave:</strong> Urraca (Doyel)</li>
<li><strong>Animal:</strong> Tigre de Bengala Real</li>
<li><strong>Canción:</strong> "Amar Sonar Bangla"</li>`,
        stats_title:"Mis <span>Números</span>",
        stat_age:"Años", stat_projects:"Proyectos", stat_skills:"Habilidades",
        stat_themes:"Temas", stat_langs:"Idiomas",
        bd_places_title:"Lugares Famosos",
        funfacts_title:"Datos <span>Curiosos</span>",
        fun_h3_1:"Programador Nocturno", fun_p_1:"Me encanta programar tarde en la noche cuando todo está tranquilo. Ahí es cuando llegan mis mejores ideas.",
        fun_h3_2:"Amante de la Música", fun_p_2:"Escucho música mientras programo. Me ayuda a concentrarme y mantiene mi ánimo.",
        fun_h3_3:"Lector de Libros", fun_p_3:"Disfruto leyendo libros de ciencia y tecnología. Aprender algo nuevo cada día es mi hábito.",
        fun_h3_4:"Fan del Fútbol", fun_p_4:"Me encanta jugar fútbol con mis amigos. Me mantiene activo y enseña trabajo en equipo."
    },
    fr: {
        nav_about:"À propos", nav_skills:"Compétences", nav_projects:"Projets", nav_gallery:"Galerie",
        nav_bangladesh:"Bangladesh", nav_journey:"Voyage", nav_family:"Famille", nav_school:"École",
        nav_contact:"Contact", nav_blog:"Blog", nav_projects_page:"Tous les projets",
        hero_subtitle:"Élève de 9e et développeur web",
        hero_title:"Salut, je suis <span>Sharan Taj.</span>",
        hero_desc:"J'habite à Mirzapur, Tangail. J'aime créer des sites web et de petites apps. J'apprends actuellement HTML, CSS, JavaScript et Python.",
        btn_explore:"Voir mon travail", btn_feed:"Me contacter",
        about_title:"À <span>Propos</span>", about_h3_1:"Qui suis-je ?",
        about_p_1:"J'ai 15 ans. Je suis en 9e (Sciences) à l'école de Mirzapur. Je vis avec ma famille à Mirzapur, Tangail. J'ai commencé la programmation pour comprendre comment fonctionnent les sites web.",
        about_h3_2:"Chef Scout",
        about_p_2:"Je suis chef de patrouille aux Scouts du Bangladesh. Le scoutisme m'a appris la discipline, à aider les autres et à travailler en équipe.",
        skills_title:"Mes <span>Compétences</span>", projects_title:"Mes <span>Projets</span>", gallery_title:"Ma <span>Galerie</span>",
        journey_title:"Mon <span>Voyage</span>", journey_h3_1:"Le Début",
        journey_p_1:"J'ai commencé en ouvrant un éditeur de code et en écrivant un titre HTML. Voir mon texte sur une page était magique. Depuis, j'apprends petit à petit.",
        journey_h3_2:"Apprentissage Continu",
        journey_p_2:"J'essaie d'apprendre quelque chose de nouveau chaque semaine — une astuce CSS, un petit script Python ou une meilleure façon d'écrire du code.",
        journey_h3_3:"Objectifs Futurs",
        journey_p_3:"Mon objectif est de devenir un bon ingénieur logiciel. Je veux créer des apps utiles aux gens. Pour l'instant, je me concentre sur mes études et de petits projets.",
        family_title:"Ma <span>Famille</span>", family_father:"Père",
        family_father_desc:"Mon père, Sohel Mohsin, me soutient toujours. Il m'encourage à apprendre de nouvelles choses et croit en moi.",
        family_mother:"Mère",
        family_mother_desc:"Ma mère, Fahmida Taj, est la personne la plus gentille que je connaisse. Elle s'occupe de tout à la maison et prie pour moi.",
        family_brother:"Frère",
        family_brother_desc:"Mon petit frère, Shayan Taj, est mon meilleur ami. On joue ensemble, on se dispute parfois et on partage tout.",
        school_title:"Mon <span>Éducation</span>",
        school_name:"Lycée de Mirzapur",
        school_desc:"Mon école a été fondée en 1915. C'est l'une des plus anciennes de Tangail. Je suis fier d'y étudier. Les professeurs sont serviables et l'ambiance est bonne.",
        school_btn:"🌐 Visiter l'École →",
        contact_title:"Entrons en <span>Contact</span>",
        contact_desc:"Tu veux dire bonjour ou poser une question ? Envoie-moi un email. Je réponds dès que possible.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 Sharan Taj.",
        bd_title:"🇧🇩 <span>Bangladesh</span>", bd_history_title:"Histoire et Indépendance",
        bd_history_text:"Le Bangladesh est devenu indépendant en 1971 après neuf mois de guerre. Le Mouvement linguistique de 1952 et le discours du 7 mars 1971 ont été des étapes importantes. Environ 3 millions de personnes ont donné leur vie. Nous célébrons le Jour de la Victoire le 16 décembre.",
        bd_symbols_title:"Symboles Nationaux", bd_culture_title:"Culture et Peuple",
        bd_culture_text:"Le Bangladesh est majoritairement bengali, mais plus de 50 petits groupes ethniques y vivent aussi. Nous célébrons ensemble Pahela Baishakh, l'Aïd, Durga Puja, Buddha Purnima et Noël.",
        bd_geography_title:"Géographie et Climat",
        bd_geography_text:"Le Bangladesh est en Asie du Sud, avec environ 147 570 km². Il est entouré par l'Inde, le Myanmar et le golfe du Bengale. Le tropique du Cancer passe au milieu. Six saisons et un climat tropical de mousson.",
        bd_links_title:"Liens Utiles",
        bd_symbols_list:`<li><strong>Fleur:</strong> Nénuphar (Shapla)</li>
<li><strong>Fruit:</strong> Jacquier</li>
<li><strong>Poisson:</strong> Hilsa</li>
<li><strong>Oiseau:</strong> Pie (Doyel)</li>
<li><strong>Animal:</strong> Tigre du Bengale Royal</li>
<li><strong>Chanson:</strong> "Amar Sonar Bangla"</li>`,
        stats_title:"Mes <span>Chiffres</span>",
        stat_age:"Ans", stat_projects:"Projets", stat_skills:"Compétences",
        stat_themes:"Thèmes", stat_langs:"Langues",
        bd_places_title:"Lieux Célèbres",
        funfacts_title:"Faits <span>Amusants</span>",
        fun_h3_1:"Codeur Nocturne", fun_p_1:"J'aime coder tard le soir quand tout est calme. C'est là que mes meilleures idées arrivent.",
        fun_h3_2:"Amateur de Musique", fun_p_2:"J'écoute de la musique en codant. Ça m'aide à me concentrer et garde mon humeur.",
        fun_h3_3:"Lecteur de Livres", fun_p_3:"J'aime lire des livres de science et technologie. Apprendre quelque chose de nouveau chaque jour est mon habitude.",
        fun_h3_4:"Fan de Football", fun_p_4:"J'aime jouer au football avec mes amis. Ça me garde actif et enseigne le travail d'équipe."
    },
    de: {
        nav_about:"Über", nav_skills:"Fähigkeiten", nav_projects:"Projekte", nav_gallery:"Galerie",
        nav_bangladesh:"Bangladesch", nav_journey:"Reise", nav_family:"Familie", nav_school:"Schule",
        nav_contact:"Kontakt", nav_blog:"Blog", nav_projects_page:"Alle Projekte",
        hero_subtitle:"Schüler der 9. Klasse & Webentwickler",
        hero_title:"Hallo, ich bin <span>Sharan Taj.</span>",
        hero_desc:"Ich lebe in Mirzapur, Tangail. Ich baue gern Websites und kleine Apps. Gerade lerne ich HTML, CSS, JavaScript und Python.",
        btn_explore:"Meine Arbeit ansehen", btn_feed:"Kontakt",
        about_title:"Über <span>Mich</span>", about_h3_1:"Wer bin ich?",
        about_p_1:"Ich bin 15 Jahre alt. Ich besuche die 9. Klasse (Naturwissenschaften) in Mirzapur. Ich lebe mit meiner Familie in Mirzapur, Tangail. Ich habe mit dem Programmieren angefangen, weil ich wissen wollte, wie Websites funktionieren.",
        about_h3_2:"Pfadfinderleiter",
        about_p_2:"Ich bin Patrouillenleiter bei Bangladesh Scouts. Pfadfinder haben mir Disziplin, Hilfsbereitschaft und Teamarbeit beigebracht.",
        skills_title:"Meine <span>Fähigkeiten</span>", projects_title:"Meine <span>Projekte</span>", gallery_title:"Meine <span>Galerie</span>",
        journey_title:"Meine <span>Reise</span>", journey_h3_1:"Der Anfang",
        journey_p_1:"Ich begann, als ich einen Code-Editor öffnete und eine HTML-Überschrift schrieb. Meinen Text auf einer Seite zu sehen, war toll. Seitdem lerne ich Schritt für Schritt.",
        journey_h3_2:"Kontinuierliches Lernen",
        journey_p_2:"Ich versuche jede Woche etwas Neues zu lernen — einen CSS-Trick, ein kleines Python-Skript oder eine saubere Art, Code zu schreiben.",
        journey_h3_3:"Zukünftige Ziele",
        journey_p_3:"Mein Ziel ist es, ein guter Softwareentwickler zu werden. Ich möchte Apps bauen, die Menschen helfen. Jetzt konzentriere ich mich auf die Schule und kleine Projekte.",
        family_title:"Meine <span>Familie</span>", family_father:"Vater",
        family_father_desc:"Mein Vater, Sohel Mohsin, unterstützt mich immer. Er ermutigt mich, Neues zu lernen, und glaubt an mich.",
        family_mother:"Mutter",
        family_mother_desc:"Meine Mutter, Fahmida Taj, ist die netteste Person, die ich kenne. Sie kümmert sich um alles zu Hause und betet für mich.",
        family_brother:"Bruder",
        family_brother_desc:"Mein jüngerer Bruder, Shayan Taj, ist mein bester Freund. Wir spielen zusammen, streiten manchmal und teilen alles.",
        school_title:"Meine <span>Bildung</span>",
        school_name:"Mirzapur Gymnasium",
        school_desc:"Meine Schule wurde 1915 gegründet. Sie ist eine der ältesten in Tangail. Ich bin stolz, hier zu lernen. Die Lehrer sind hilfsbereit und die Umgebung ist gut.",
        school_btn:"🌐 Schule Besuchen →",
        contact_title:"Lass uns <span>Verbinden</span>",
        contact_desc:"Du willst Hallo sagen oder etwas fragen? Schreib mir eine E-Mail. Ich antworte so schnell ich kann.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 Sharan Taj.",
        bd_title:"🇧🇩 <span>Bangladesch</span>", bd_history_title:"Geschichte & Unabhängigkeit",
        bd_history_text:"Bangladesch wurde 1971 nach neun Monaten Krieg unabhängig. Die Sprachbewegung 1952 und die Rede vom 7. März 1971 waren wichtige Schritte. Rund 3 Millionen Menschen gaben ihr Leben. Am 16. Dezember feiern wir den Siegstag.",
        bd_symbols_title:"Nationale Symbole", bd_culture_title:"Kultur & Menschen",
        bd_culture_text:"Bangladesch ist überwiegend bengalisch, aber hier leben auch über 50 kleine ethnische Gruppen. Wir feiern gemeinsam Pahela Baishakh, Eid, Durga Puja, Buddha Purnima und Weihnachten.",
        bd_geography_title:"Geographie & Klima",
        bd_geography_text:"Bangladesch liegt in Südasien, mit etwa 147.570 km². Es grenzt an Indien, Myanmar und den Golf von Bengalen. Der Wendekreis des Krebses verläuft durch die Mitte. Sechs Jahreszeiten und tropisches Monsunklima.",
        bd_links_title:"Nützliche Links",
        bd_symbols_list:`<li><strong>Blume:</strong> Seerose (Shapla)</li>
<li><strong>Frucht:</strong> Jackfrucht</li>
<li><strong>Fisch:</strong> Hilsa</li>
<li><strong>Vogel:</strong> Elster (Doyel)</li>
<li><strong>Tier:</strong> Königlicher Bengalischer Tiger</li>
<li><strong>Lied:</strong> "Amar Sonar Bangla"</li>`,
        stats_title:"Meine <span>Zahlen</span>",
        stat_age:"Jahre", stat_projects:"Projekte", stat_skills:"Fähigkeiten",
        stat_themes:"Themen", stat_langs:"Sprachen",
        bd_places_title:"Berühmte Orte",
        funfacts_title:"Lustige <span>Fakten</span>",
        fun_h3_1:"Nachtcodierer", fun_p_1:"Ich liebe es, spät in der Nacht zu coden, wenn alles ruhig ist. Dann kommen meine besten Ideen.",
        fun_h3_2:"Musikliebhaber", fun_p_2:"Ich höre Musik beim Coden. Es hilft mir, mich zu konzentrieren und hält meine Stimmung gut.",
        fun_h3_3:"Bücherleser", fun_p_3:"Ich lese gern Wissenschafts- und Technologiebücher. Jeden Tag etwas Neues zu lernen ist meine Gewohnheit.",
        fun_h3_4:"Fußballfan", fun_p_4:"Ich spiele gern Fußball mit meinen Freunden. Es hält mich aktiv und lehrt Teamarbeit."
    },
    ja: {
        nav_about:"私について", nav_skills:"スキル", nav_projects:"プロジェクト", nav_gallery:"ギャラリー",
        nav_bangladesh:"バングラデシュ", nav_journey:"旅", nav_family:"家族", nav_school:"学校",
        nav_contact:"連絡先", nav_blog:"ブログ", nav_projects_page:"すべてのプロジェクト",
        hero_subtitle:"9年生・ウェブ開発者",
        hero_title:"こんにちは、<span>シャラン・タージ</span>です。",
        hero_desc:"ミルザプール、タンガイルに住んでいます。ウェブサイトや小さなアプリを作るのが好きです。今は HTML、CSS、JavaScript、Python を学んでいます。",
        btn_explore:"作品を見る", btn_feed:"連絡する",
        about_title:"私に<span>ついて</span>", about_h3_1:"私は誰？",
        about_p_1:"15歳です。ミルザプールの学校で9年生（理科）を学んでいます。家族とミルザプール、タンガイルに住んでいます。ウェブサイトの仕組みを知りたくてプログラミングを始めました。",
        about_h3_2:"スカウトリーダー",
        about_p_2:"バングラデシュスカウトのパトロールリーダーです。スカウト活動で規律、人を助けること、チームワークを学びました。",
        skills_title:"私の<span>スキル</span>", projects_title:"私の<span>プロジェクト</span>", gallery_title:"私の<span>ギャラリー</span>",
        journey_title:"私の<span>旅</span>", journey_h3_1:"始まり",
        journey_p_1:"コードエディタを開いて HTML の見出しを書いたのが始まりです。自分の文章がページに表示されて感動しました。それから少しずつ学んでいます。",
        journey_h3_2:"継続的な学習",
        journey_p_2:"毎週何か新しいことを学ぶようにしています — CSS のテクニック、小さな Python スクリプト、きれいなコードの書き方など。",
        journey_h3_3:"将来の目標",
        journey_p_3:"目標は良いソフトウェアエンジニアになることです。人の役に立つアプリを作りたいです。今は勉強と小さなプロジェクトに集中しています。",
        family_title:"私の<span>家族</span>", family_father:"父",
        family_father_desc:"父のソヘル・モーシンはいつも支えてくれます。新しいことを学ぶよう励まし、信じてくれます。",
        family_mother:"母",
        family_mother_desc:"母のファミダ・タージは私が知る中で一番優しい人です。家のことを全部やってくれて、私のために祈ってくれます。",
        family_brother:"弟",
        family_brother_desc:"弟のシャヤン・タージは親友です。一緒に遊び、時々けんかし、何でも共有します。",
        school_title:"私の<span>教育</span>",
        school_name:"ミルザプール政府S.K.パイロットモデル高校",
        school_desc:"私の学校は1915年に設立されました。タンガイルで最も古い学校の一つです。ここで学べて誇りに思います。先生は親切で環境も良いです。",
        school_btn:"🌐 学校サイトへ →",
        contact_title:"つながり<span>ましょう</span>",
        contact_desc:"こんにちはと言いたい、または質問がありますか？メールしてください。できるだけ早く返信します。",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 シャラン・タージ。",
        bd_title:"🇧🇩 <span>バングラデシュ</span>", bd_history_title:"歴史と独立",
        bd_history_text:"バングラデシュは1971年、9か月の戦争の後に独立しました。1952年の言語運動と1971年3月7日の演説が重要な一歩でした。約300万人が命を捧げました。12月16日に勝利の日を祝います。",
        bd_symbols_title:"国家のシンボル", bd_culture_title:"文化と人々",
        bd_culture_text:"バングラデシュは主にベンガル人ですが、50以上の小さな民族グループも住んでいます。パヘラ・バイシャク、イード、ドゥルガ・プジャ、ブッダ・プルニマ、クリスマスを一緒に祝います。",
        bd_geography_title:"地理と気候",
        bd_geography_text:"バングラデシュは南アジアにあり、面積は約147,570平方キロメートルです。インド、ミャンマー、ベンガル湾に囲まれています。北回帰線が中央を通ります。6つの季節と熱帯モンスーン気候です。",
        bd_links_title:"役立つリンク",
        bd_symbols_list:`<li><strong>花:</strong> スイレン (シャプラ)</li>
<li><strong>果物:</strong> ジャックフルーツ</li>
<li><strong>魚:</strong> ヒルサ</li>
<li><strong>鳥:</strong> カササギ (ドエル)</li>
<li><strong>動物:</strong> ロイヤルベンガルトラ</li>
<li><strong>歌:</strong> 「アマール・ソナール・バングラ」</li>`,
        stats_title:"私の<span>数字</span>",
        stat_age:"歳", stat_projects:"プロジェクト", stat_skills:"スキル",
        stat_themes:"テーマ", stat_langs:"言語",
        bd_places_title:"有名な場所",
        funfacts_title:"面白い<span>事実</span>",
        fun_h3_1:"ナイトコーダー", fun_p_1:"夜中にすべてが静かなときにコーディングするのが好きです。そのとき最高のアイデアが浮かびます。",
        fun_h3_2:"音楽好き", fun_p_2:"コーディング中に音楽を聴きます。集中力が高まり、気分も良くなります。",
        fun_h3_3:"読書家", fun_p_3:"科学と技術の本を読むのが好きです。毎日何か新しいことを学ぶのが習慣です。",
        fun_h3_4:"サッカーファン", fun_p_4:"友達とサッカーをするのが好きです。体を動かし、チームワークを学べます。"
    },
    ru: {
        nav_about:"Обо мне", nav_skills:"Навыки", nav_projects:"Проекты", nav_gallery:"Галерея",
        nav_bangladesh:"Бангладеш", nav_journey:"Путь", nav_family:"Семья", nav_school:"Школа",
        nav_contact:"Контакты", nav_blog:"Блог", nav_projects_page:"Все проекты",
        hero_subtitle:"Ученик 9 класса и веб-разработчик",
        hero_title:"Привет, я <span>Шаран Тадж.</span>",
        hero_desc:"Я живу в Мирзапуре, Тангайл. Мне нравится делать сайты и небольшие приложения. Сейчас учу HTML, CSS, JavaScript и Python.",
        btn_explore:"Мои работы", btn_feed:"Связаться",
        about_title:"Обо <span>мне</span>", about_h3_1:"Кто я?",
        about_p_1:"Мне 15 лет. Учусь в 9 классе (наука) в школе Мирзапура. Живу с семьёй в Мирзапуре, Тангайл. Начал учиться программированию, потому что хотел понять, как работают сайты.",
        about_h3_2:"Скаут-Лидер",
        about_p_2:"Я лидер патруля в скаутах Бангладеш. Скаутинг научил меня дисциплине, помощи другим и работе в команде.",
        skills_title:"Мои <span>Навыки</span>", projects_title:"Мои <span>Проекты</span>", gallery_title:"Моя <span>Галерея</span>",
        journey_title:"Мой <span>Путь</span>", journey_h3_1:"Начало",
        journey_p_1:"Всё началось, когда я открыл редактор кода и написал простой HTML-заголовок. Увидеть свой текст на странице было здорово. С тех пор учусь понемногу.",
        journey_h3_2:"Непрерывное обучение",
        journey_p_2:"Стараюсь каждую неделю узнавать что-то новое — трюк CSS, небольшой скрипт Python или лучший способ писать чистый код.",
        journey_h3_3:"Цели на будущее",
        journey_p_3:"Моя цель — стать хорошим инженером-программистом. Хочу создавать приложения, полезные людям. Пока сосредоточен на учёбе и небольших проектах.",
        family_title:"Моя <span>Семья</span>", family_father:"Отец",
        family_father_desc:"Мой отец, Сохель Мохсин, всегда меня поддерживает. Он поощряет учиться новому и верит в меня.",
        family_mother:"Мать",
        family_mother_desc:"Моя мама, Фахмида Тадж, самый добрый человек, которого я знаю. Она заботится обо всём дома и молится за меня.",
        family_brother:"Брат",
        family_brother_desc:"Мой младший брат, Шаян Тадж, мой лучший друг. Мы играем вместе, иногда ссоримся и делимся всем.",
        school_title:"Мое <span>Образование</span>",
        school_name:"Школа Мирзапура",
        school_desc:"Моя школа основана в 1915 году. Одна из старейших в Тангайле. Горжусь, что учусь здесь. Учителя помогают, обстановка хорошая.",
        school_btn:"🌐 Сайт Школы →",
        contact_title:"Давайте <span>Свяжемся</span>",
        contact_desc:"Хочешь поздороваться или что-то спросить? Напиши мне на почту. Отвечу как можно быстрее.",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 Шаран Тадж.",
        bd_title:"🇧🇩 <span>Бангладеш</span>", bd_history_title:"История и Независимость",
        bd_history_text:"Бангладеш стал независимым в 1971 году после девяти месяцев войны. Языковое движение 1952 года и речь 7 марта 1971 года были важными шагами. Около 3 миллионов человек отдали свои жизни. 16 декабря мы празднуем День Победы.",
        bd_symbols_title:"Национальные Символы", bd_culture_title:"Культура и Люди",
        bd_culture_text:"Бангладеш в основном бенгальский, но здесь живут более 50 малых этнических групп. Мы вместе празднуем Пахела Байшах, Ид, Дурга Пуджу, Будда Пурниму и Рождество.",
        bd_geography_title:"География и Климат",
        bd_geography_text:"Бангладеш находится в Южной Азии, площадь около 147 570 кв. км. Его окружают Индия, Мьянма и Бенгальский залив. Тропик Рака проходит через середину. Шесть сезонов и тропический муссонный климат.",
        bd_links_title:"Полезные Ссылки",
        bd_symbols_list:`<li><strong>Цветок:</strong> Кувшинка (Шапла)</li>
<li><strong>Фрукт:</strong> Джекфрут</li>
<li><strong>Рыба:</strong> Хилса</li>
<li><strong>Птица:</strong> Сорока (Доэль)</li>
<li><strong>Животное:</strong> Королевский бенгальский тигр</li>
<li><strong>Песня:</strong> «Амар Сонар Бангла»</li>`,
        stats_title:"Мои <span>Цифры</span>",
        stat_age:"Лет", stat_projects:"Проектов", stat_skills:"Навыков",
        stat_themes:"Тем", stat_langs:"Языков",
        bd_places_title:"Известные Места",
        funfacts_title:"Забавные <span>Факты</span>",
        fun_h3_1:"Ночной Кодер", fun_p_1:"Люблю программировать поздно ночью, когда всё тихо. Тогда приходят лучшие идеи.",
        fun_h3_2:"Любитель Музыки", fun_p_2:"Слушаю музыку во время программирования. Это помогает сосредоточиться и держит настроение.",
        fun_h3_3:"Читатель Книг", fun_p_3:"Мне нравится читать книги по науке и технологиям. Узнавать что-то новое каждый день — моя привычка.",
        fun_h3_4:"Фанат Футбола", fun_p_4:"Люблю играть в футбол с друзьями. Это держит меня активным и учит командной работе."
    },
    zh: {
        nav_about:"关于", nav_skills:"技能", nav_projects:"项目", nav_gallery:"相册",
        nav_bangladesh:"孟加拉国", nav_journey:"旅程", nav_family:"家庭", nav_school:"学校",
        nav_contact:"联系", nav_blog:"博客", nav_projects_page:"所有项目",
        hero_subtitle:"九年级学生 & 网页开发者",
        hero_title:"你好，我是<span>沙兰·塔吉。</span>",
        hero_desc:"我住在米尔扎普尔，坦盖尔。我喜欢做网站和小应用。现在正在学习 HTML、CSS、JavaScript 和 Python。",
        btn_explore:"看我的作品", btn_feed:"联系我",
        about_title:"关于<span>我</span>", about_h3_1:"我是谁？",
        about_p_1:"我15岁。在米尔扎普尔学校读九年级（理科）。和家人住在米尔扎普尔，坦盖尔。开始学编程是因为想知道网站是怎么工作的。",
        about_h3_2:"童军领袖",
        about_p_2:"我是孟加拉国童军的巡逻队长。童军教会了我纪律、帮助他人和团队合作。",
        skills_title:"我的<span>技能</span>", projects_title:"我的<span>项目</span>", gallery_title:"我的<span>相册</span>",
        journey_title:"我的<span>旅程</span>", journey_h3_1:"开始",
        journey_p_1:"第一次打开代码编辑器写 HTML 标题时开始的。看到自己的文字显示在页面上，感觉很棒。从那以后一点点学习。",
        journey_h3_2:"持续学习",
        journey_p_2:"每周都试着学点新东西——一个 CSS 技巧、一个小 Python 脚本，或者写出更干净的代码。",
        journey_h3_3:"未来目标",
        journey_p_3:"我的目标是成为一名优秀的软件工程师。想做出对人们有用的应用。现在专注于学业和小项目。",
        family_title:"我的<span>家庭</span>", family_father:"父亲",
        family_father_desc:"我的父亲 Sohel Mohsin 一直支持我。他鼓励我学新东西，相信我。",
        family_mother:"母亲",
        family_mother_desc:"我的母亲 Fahmida Taj 是我认识的最善良的人。她照顾家里的一切，为我祈祷。",
        family_brother:"兄弟",
        family_brother_desc:"我的弟弟 Shayan Taj 是我最好的朋友。我们一起玩，有时吵架，什么都会分享。",
        school_title:"我的<span>教育</span>",
        school_name:"米尔扎普尔政府S.K.试点模范高中",
        school_desc:"我的学校成立于1915年。是坦盖尔最古老的学校之一。在这里学习我很自豪。老师很热心，环境也好。",
        school_btn:"🌐 访问学校网站 →",
        contact_title:"让我们<span>联系</span>",
        contact_desc:"想打个招呼或问点什么？给我发邮件。我会尽快回复。",
        contact_btn:"✉️ sharantajst@gmail.com", footer_text:"© 2026 沙兰·塔吉。",
        bd_title:"🇧🇩 <span>孟加拉国</span>", bd_history_title:"历史与独立",
        bd_history_text:"孟加拉国在1971年经过九个月的战争后独立。1952年的语言运动和1971年3月7日的演讲是重要的一步。约300万人献出了生命。我们在12月16日庆祝胜利日。",
        bd_symbols_title:"国家象征", bd_culture_title:"文化与人民",
        bd_culture_text:"孟加拉国主要是孟加拉人，但也有50多个小民族群体住在这里。我们一起庆祝孟加拉新年、开斋节、杜尔迦节、佛诞节和圣诞节。",
        bd_geography_title:"地理与气候",
        bd_geography_text:"孟加拉国位于南亚，面积约147,570平方公里。周围是印度、缅甸和孟加拉湾。北回归线从中间穿过。有六个季节和热带季风气候。",
        bd_links_title:"有用链接",
        bd_symbols_list:`<li><strong>花：</strong>睡莲（沙普拉）</li>
<li><strong>水果：</strong>菠萝蜜</li>
<li><strong>鱼：</strong>鲥鱼（伊利什）</li>
<li><strong>鸟：</strong>喜鹊（多耶尔）</li>
<li><strong>动物：</strong>皇家孟加拉虎</li>
<li><strong>歌曲：</strong>《我的金色孟加拉》</li>`,
        stats_title:"我的<span>数字</span>",
        stat_age:"岁", stat_projects:"项目", stat_skills:"技能",
        stat_themes:"主题", stat_langs:"语言",
        bd_places_title:"著名地点",
        funfacts_title:"有趣<span>事实</span>",
        fun_h3_1:"夜间程序员", fun_p_1:"我喜欢在深夜一切安静时编程。那时我最好的想法会涌现。",
        fun_h3_2:"音乐爱好者", fun_p_2:"编程时听音乐。它帮助我集中注意力，保持好心情。",
        fun_h3_3:"书籍读者", fun_p_3:"我喜欢读科学和技术书籍。每天学点新东西是我的习惯。",
        fun_h3_4:"足球迷", fun_p_4:"我喜欢和朋友踢足球。它让我保持活跃，也教会我团队合作。"
    }
};

function changeLanguage(lang) {
    const dict = translations[lang] || translations['en'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (dict[key].includes('<span>')) el.innerHTML = dict[key];
            else el.innerText = dict[key];
        }
    });
    const aboutCards = document.querySelectorAll('#about .card .type-effect');
    const journeyCards = document.querySelectorAll('#journey .card .type-effect');
    const familyCards = document.querySelectorAll('#family .card .type-effect');
    const schoolCards = document.querySelectorAll('#school .card .type-effect');
    const cardMappings = [
        { els:[aboutCards[0], aboutCards[1]], texts:[dict.about_p_1, dict.about_p_2] },
        { els:[journeyCards[0], journeyCards[1], journeyCards[2]], texts:[dict.journey_p_1, dict.journey_p_2, dict.journey_p_3] },
        { els:[familyCards[0], familyCards[1], familyCards[2]], texts:[dict.family_father_desc, dict.family_mother_desc, dict.family_brother_desc] },
        { els:[schoolCards[0]], texts:[dict.school_desc] }
    ];
    cardMappings.forEach(group => {
        group.els.forEach((el, i) => {
            if (!el) return;
            const newText = group.texts[i]; if (!newText) return;
            el.setAttribute('data-text', newText);
            el.innerText = '';
            el.classList.remove('typed-done');
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('typed-done');
                typeText(el);
            }
        });
    });
    const symbolList = document.querySelector('#bangladesh .bd-card ul');
    if (symbolList && dict.bd_symbols_list) symbolList.innerHTML = dict.bd_symbols_list;
    localStorage.setItem('portfolio_lang', lang);
}

function typeText(element) {
    const text = element.getAttribute('data-text');
    if (!text) return;
    element.innerHTML = '';
    element.classList.add('typing-cursor');
    let index = 0;
    (function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index++);
            setTimeout(type, 10);
        } else {
            element.classList.remove('typing-cursor');
        }
    })();
}

// ===== 7. Hero Rotating Text =====
const rotatorWords = ['Web Developer','Python Learner','Scout Leader','Student','Problem Solver'];
let rotatorIndex = 0, rotatorChar = 0, rotatorDeleting = false;
const rotatorEl = document.getElementById('rotatorText');
function rotateText() {
    if (!rotatorEl) return;
    const word = rotatorWords[rotatorIndex];
    if (!rotatorDeleting) {
        rotatorEl.textContent = word.slice(0, rotatorChar + 1);
        rotatorChar++;
        if (rotatorChar === word.length) { rotatorDeleting = true; setTimeout(rotateText, 1500); return; }
        setTimeout(rotateText, 80);
    } else {
        rotatorEl.textContent = word.slice(0, rotatorChar - 1);
        rotatorChar--;
        if (rotatorChar === 0) { rotatorDeleting = false; rotatorIndex = (rotatorIndex + 1) % rotatorWords.length; setTimeout(rotateText, 300); return; }
        setTimeout(rotateText, 40);
    }
}
rotateText();

// ===== 8. Reveal + Extras (IntersectionObserver) =====
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('active');
        el.querySelectorAll('.type-effect').forEach(te => {
            if (!te.classList.contains('typed-done') && te.getAttribute('data-text')) {
                te.classList.add('typed-done');
                typeText(te);
            }
        });
        el.querySelectorAll('.skill-bar-fill').forEach(bar => {
            if (!bar.classList.contains('filled')) {
                bar.classList.add('filled');
                setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; }, 200);
            }
        });
        el.querySelectorAll('.stat-number').forEach(counter => {
            if (counter.classList.contains('counted')) return;
            const target = parseInt(counter.getAttribute('data-count'));
            counter.classList.add('counted');
            let cur = 0;
            const step = Math.max(1, Math.floor(target / 40));
            const timer = setInterval(() => {
                cur += step;
                if (cur >= target) { cur = target; clearInterval(timer); }
                counter.textContent = cur + (target >= 10 ? '+' : '');
            }, 40);
        });
        revealObserver.unobserve(el);
    });
}, { threshold: 0.15 });

function reveal() {
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    document.querySelectorAll('.section-title').forEach(t => {
        if (t.getBoundingClientRect().top < window.innerHeight - 100) t.classList.add('active');
    });
}
reveal();

const titleObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.5 });
document.querySelectorAll('.section-title').forEach(t => titleObserver.observe(t));

// ===== 9. Scroll effects (throttled) =====
let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        const y = window.scrollY;
        const heroChar = document.querySelector('.hero-character');
        if (heroChar && y < window.innerHeight) heroChar.style.transform = `translateY(${y * 0.15}px)`;
        const navEl = document.querySelector('nav');
        if (navEl) navEl.classList.toggle('scrolled', y > 80);
        const sp = document.getElementById('scrollProgress');
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        if (sp) sp.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';
        const btt = document.getElementById('backToTop');
        if (btt) btt.classList.toggle('show', y > 400);
        const ring = btt && btt.querySelector('circle');
        if (ring) {
            const c = 2 * Math.PI * 23;
            ring.style.strokeDashoffset = c - c * (docH > 0 ? y / docH : 0);
        }
        // active nav link
        let currentId = '';
        document.querySelectorAll('section[id], div[id]').forEach(sec => {
            const r = sec.getBoundingClientRect();
            if (r.top <= 120 && r.bottom >= 120) currentId = sec.id;
        });
        document.querySelectorAll('.nav-links a').forEach(a => {
            const href = a.getAttribute('href') || '';
            a.classList.toggle('active', href === '#' + currentId);
        });
        scrollTicking = false;
    });
}, { passive: true });

// ===== 10. 3D Tilt + Spotlight =====
if (isDesktop && !prefersReduced) {
    document.querySelectorAll('.card, .bd-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            const cx = rect.width / 2, cy = rect.height / 2;
            const rX = ((y - cy) / cy) * -8, rY = ((x - cx) / cx) * 8;
            card.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
}

// ===== 11. Hero spotlight =====
const heroEl = document.querySelector('.hero');
if (heroEl && isDesktop && !prefersReduced) {
    let spot = heroEl.querySelector('.hero-spotlight');
    if (!spot) { spot = document.createElement('div'); spot.className = 'hero-spotlight'; heroEl.appendChild(spot); }
    heroEl.addEventListener('mousemove', e => {
        const r = heroEl.getBoundingClientRect();
        heroEl.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        heroEl.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
}

// ===== 12. Magnetic elements =====
if (isDesktop && !prefersReduced) {
    document.querySelectorAll('.btn, .back-btn, .widget, .social-link').forEach(el => {
        el.classList.add('magnetic');
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0,0)'; });
    });
}

// ===== 13. Flip cards =====
document.querySelectorAll('.flip-card').forEach(fc =>
    fc.addEventListener('click', () => fc.classList.toggle('flipped'))
);

// ===== 14. Music =====
const audio = document.getElementById('bgMusic');
let hasPlayed = false;
function playMusicOnFirstClick() {
    if (!hasPlayed && audio) audio.play().then(() => { hasPlayed = true; }).catch(() => {});
}
document.addEventListener('click', playMusicOnFirstClick, { once: true });
document.addEventListener('touchstart', playMusicOnFirstClick, { once: true, passive: true });

// ===== 15. Particles (with connection lines) =====
const canvas = document.getElementById('particles-js');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    function resizeCanvas() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    for (let k = 0; k < 70; k++) particles.push({ x: Math.random() * W, y: Math.random() * H, size: Math.random() * 2.5, vx: Math.random() * 1 - 0.5, vy: Math.random() * 1 - 0.5 });
    let mouse = { x: -9999, y: -9999 };
    if (isDesktop) window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    (function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(99,102,241,0.4)';
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        });
        // Connection lines (nearby pairs)
        if (!prefersReduced) {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i], b = particles[j];
                    const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
                    if (d2 < 120 * 120) {
                        const alpha = 1 - Math.sqrt(d2) / 120;
                        ctx.strokeStyle = `rgba(99,102,241,${alpha * 0.25})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
            }
        }
    })();
}

// ===== 16. FX Canvas (theme-based effects) =====
let fxCanvas = document.getElementById('fx-canvas');
if (!fxCanvas) {
    fxCanvas = document.createElement('canvas');
    fxCanvas.id = 'fx-canvas';
    document.body.appendChild(fxCanvas);
}
const fx = fxCanvas.getContext('2d');
let fxMode = 'none', fxItems = [];
function resizeFx() { fxCanvas.width = innerWidth; fxCanvas.height = innerHeight; }
resizeFx();
window.addEventListener('resize', () => { resizeFx(); initFx(); }, { passive: true });

function initFx() {
    fxItems = [];
    if (fxMode === 'matrix') {
        const cols = Math.floor(innerWidth / 16);
        for (let i = 0; i < cols; i++) {
            fxItems.push({
                x: i * 16, y: Math.random() * innerHeight,
                speed: 2 + Math.random() * 3,
                chars: Array.from({ length: 12 }, () => String.fromCharCode(0x30A0 + Math.random() * 96))
            });
        }
    } else if (fxMode === 'snow') {
        for (let i = 0; i < 80; i++) fxItems.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + 1, vy: 0.5 + Math.random() * 1.5, vx: Math.random() * 0.5 - 0.25 });
    } else if (fxMode === 'glitter') {
        for (let i = 0; i < 70; i++) fxItems.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + 0.5, ph: Math.random() * Math.PI * 2 });
    } else if (fxMode === 'aurora') {
        for (let i = 0; i < 5; i++) fxItems.push({ x: Math.random() * innerWidth, y: -100, speed: 0.2 + Math.random() * 0.4, hue: Math.random() * 360 });
    }
}
function updateFxMode(theme) {
    const map = {
        'theme-matrix-green': 'matrix',
        'theme-arctic-ice': 'snow',
        'theme-royal-gold': 'glitter',
        'theme-aurora': 'aurora'
    };
    fxMode = map['theme-' + theme] || 'none';
    initFx();
}
(function loopFx() {
    requestAnimationFrame(loopFx);
    if (prefersReduced || fxMode === 'none') { fx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); return; }
    fx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    if (fxMode === 'matrix') {
        fx.fillStyle = 'rgba(0,0,0,0.12)';
        fx.fillRect(0, 0, fxCanvas.width, fxCanvas.height);
        fx.font = '16px monospace';
        fxItems.forEach(c => {
            c.chars.forEach((ch, idx) => {
                const y = c.y - idx * 18;
                fx.fillStyle = idx === 0 ? '#c8ffd0' : `rgba(0,255,65,${1 - idx / 12})`;
                fx.fillText(ch, c.x, y);
            });
            c.y += c.speed;
            if (c.y > innerHeight + 200) {
                c.y = -Math.random() * 200;
                c.chars = Array.from({ length: 12 }, () => String.fromCharCode(0x30A0 + Math.random() * 96));
            }
        });
    } else if (fxMode === 'snow') {
        fxItems.forEach(s => {
            s.y += s.vy; s.x += s.vx;
            if (s.y > innerHeight + 5) { s.y = -5; s.x = Math.random() * innerWidth; }
            fx.beginPath(); fx.fillStyle = 'rgba(255,255,255,0.85)';
            fx.arc(s.x, s.y, s.r, 0, Math.PI * 2); fx.fill();
        });
    } else if (fxMode === 'glitter') {
        fxItems.forEach(g => {
            g.ph += 0.05;
            const a = (Math.sin(g.ph) + 1) / 2;
            fx.beginPath(); fx.fillStyle = `rgba(255,215,0,${a})`;
            fx.arc(g.x, g.y, g.r, 0, Math.PI * 2); fx.fill();
        });
    } else if (fxMode === 'aurora') {
        fxItems.forEach(a => {
            a.y += a.speed;
            if (a.y > innerHeight) a.y = -200;
            const grad = fx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 400);
            grad.addColorStop(0, `hsla(${a.hue},80%,60%,0.25)`);
            grad.addColorStop(1, 'hsla(0,0%,0%,0)');
            fx.fillStyle = grad;
            fx.fillRect(0, 0, fxCanvas.width, fxCanvas.height);
        });
    }
})();

// ===== 17. Particle burst on button click =====
document.addEventListener('click', e => {
    const t = e.target.closest('.btn, .back-btn, .filter-btn, .share-btn, .email-btn');
    if (!t || prefersReduced) return;
    const x = e.clientX, y = e.clientY;
    for (let i = 0; i < 8; i++) {
        const p = document.createElement('div');
        p.className = 'burst-particle';
        const ang = (Math.PI * 2 * i) / 8, dist = 40 + Math.random() * 30;
        p.style.left = x + 'px'; p.style.top = y + 'px';
        p.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
        p.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
        p.style.background = `hsl(${Math.random() * 360},80%,65%)`;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 700);
    }
});

// ===== 18. Card ripple =====
document.querySelectorAll('.card, .stat-card, .bd-card').forEach(card => {
    card.addEventListener('click', e => {
        const r = card.getBoundingClientRect();
        const rip = document.createElement('span');
        rip.className = 'ripple';
        const size = Math.max(r.width, r.height);
        rip.style.width = rip.style.height = size + 'px';
        rip.style.left = (e.clientX - r.left - size / 2) + 'px';
        rip.style.top = (e.clientY - r.top - size / 2) + 'px';
        card.appendChild(rip);
        setTimeout(() => rip.remove(), 600);
    });
});

// ===== 19. Image skeleton =====
document.querySelectorAll('img').forEach(img => {
    if (img.complete) img.classList.add('loaded');
    else {
        img.addEventListener('load', () => img.classList.add('loaded'));
        img.addEventListener('error', () => img.classList.add('loaded'));
    }
});

// ===== 20. Page transition fade =====
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http')) {
            e.preventDefault();
            document.body.classList.add('page-exit');
            setTimeout(() => { window.location.href = href; }, 350);
        }
    });
});

// ===== 21. Back-to-top ring SVG =====
const btt = document.getElementById('backToTop');
if (btt && !btt.querySelector('svg')) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 50 50');
    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '25'); circle.setAttribute('cy', '25'); circle.setAttribute('r', '23');
    svg.appendChild(circle);
    btt.appendChild(svg);
}
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ===== 22. Share / Print / Toast =====
function sharePage() {
    const data = { title: 'Sharan Taj | Portfolio', text: 'Check out my portfolio!', url: 'https://sharantaj.podu.dev' };
    if (navigator.share) navigator.share(data).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(() => showToast('🔗 Link copied!'));
    else prompt('Copy this link:', data.url);
}
function printCV() { document.body.classList.remove('loading-active'); window.print(); }
function showToast(msg) {
    const t = document.createElement('div');
    t.innerText = msg;
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,var(--primary),var(--secondary));color:#fff;padding:12px 24px;border-radius:30px;font-weight:600;font-size:.95rem;z-index:999999;box-shadow:0 10px 30px rgba(0,0,0,.3);';
    document.body.appendChild(t);
    setTimeout(() => {
        t.style.transition = 'opacity .4s,transform .4s';
        t.style.opacity = '0';
        t.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => t.remove(), 400);
    }, 2500);
}

// ===== 23. Contact Form AJAX =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.disabled = true; btn.innerText = 'Sending...';
        try {
            const res = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });
            if (res.ok) { showToast('✅ Message sent!'); contactForm.reset(); confetti(); }
            else showToast('❌ Failed. Try again.');
        } catch (err) { showToast('❌ Network error.'); }
        finally { btn.disabled = false; btn.innerText = originalText; }
    });
}

// ===== 24. Confetti (form success) =====
function confetti() {
    if (prefersReduced) return;
    for (let i = 0; i < 40; i++) {
        const c = document.createElement('div');
        c.className = 'burst-particle';
        c.style.cssText = `position:fixed;left:50%;top:50%;width:8px;height:8px;background:hsl(${Math.random()*360},80%,60%);border-radius:${Math.random() > 0.5 ? '50%' : '2px'};pointer-events:none;z-index:999999;`;
        const ang = Math.random() * Math.PI * 2, dist = 100 + Math.random() * 200;
        c.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
        c.style.setProperty('--dy', Math.sin(ang) * dist + 'px');
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 800);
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
