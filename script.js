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
    document.querySelectorAll('a, button, .card, .gallery-item, select, .bd-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
}

// ===== থিম ও অ্যাকসেন্ট =====
const ALL_THEMES = ['theme-cyberpunk', 'theme-aurora', 'theme-crimson', 'theme-neon-mint', 'theme-solar-flare', 'theme-ocean-deep', 'theme-matrix-green', 'theme-royal-gold', 'theme-purple-haze', 'theme-arctic-ice'];
function changeTheme(theme) {
    document.body.classList.remove(...ALL_THEMES);
    document.body.classList.add('theme-' + theme);
    localStorage.setItem('portfolio_theme_mode', theme);
}
function changeAccent(color) {
    const map = {
        purple: { p: '#6366f1', s: '#ec4899', g: 'rgba(99,102,241,0.8)' },
        cyan: { p: '#06b6d4', s: '#3b82f6', g: 'rgba(6,182,212,0.8)' },
        emerald: { p: '#10b981', s: '#34d399', g: 'rgba(16,185,129,0.8)' },
        sunset: { p: '#f59e0b', s: '#ef4444', g: 'rgba(245,158,11,0.8)' }
    };
    const c = map[color] || map.purple;
    document.documentElement.style.setProperty('--primary', c.p);
    document.documentElement.style.setProperty('--secondary', c.s);
    document.documentElement.style.setProperty('--primary-glow', c.g);
    localStorage.setItem('portfolio_accent', color);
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

// ===== লাইটবক্স =====
function openLightbox(src) { document.getElementById('lightboxImg').src = src; document.getElementById('lightbox').classList.add('open'); }
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }

// ===== স্কিল বার =====
function animateSkillBars() { document.querySelectorAll('.skill-fill').forEach(bar => { bar.style.width = bar.getAttribute('data-width'); }); }

// ===== কমান্ড প্যালেট =====
const cmdSections = ['About', 'Skills', 'Projects', 'Gallery', 'Bangladesh', 'Journey', 'Family', 'School', 'Contact'];
function toggleCmd() {
    const cmd = document.getElementById('cmdPalette');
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

// ===== ১০ ভাষার অনুবাদ =====
const translations = {
    en: {
        nav_about: "About", nav_skills: "Skills", nav_projects_page: "Projects", nav_blog: "Blog", nav_projects: "Projects", nav_gallery: "Gallery", nav_bangladesh: "Bangladesh", nav_journey: "Journey", nav_family: "Family", nav_school: "School", nav_contact: "Contact", nav_feed: "Social Feed",
        hero_subtitle: "Software Developer & Student", hero_title: "Hi, I am <span>Sharan Taj.</span>", hero_desc: "A passionate developer and scout leader crafting modern web experiences.",
        btn_explore: "Explore My World", btn_feed: "Visit Feed",
        about_title: "About <span>Me</span>", about_h3_1: "Who am I?", about_p_1: "I am a 15-year-old tech enthusiast from Mirzapur, Tangail. Currently studying in Class 9 (Science), I have a deep passion for building web applications and exploring the digital world. My journey into programming started with a simple curiosity about how things work behind the screen. Today, that curiosity has grown into a lifelong dedication to learning new technologies and solving real-world problems through code. I believe that technology can change lives, and I want to be at the forefront of that change.",
        about_h3_2: "Scout Leader", about_p_2: "As a proud Patrol Leader in Bangladesh Scouts, I have learned discipline, leadership, and the true value of serving the community. Scouting has shaped my character and taught me how to lead a team with patience and responsibility. Whether it's organizing a camp or helping a fellow scout, I always try to give my best. These leadership skills are not just limited to my scouting life; I apply them every day in my academics, my coding projects, and my relationships with others.",
        skills_title: "My <span>Skills</span>", projects_title: "My <span>Projects</span>", gallery_title: "My <span>Gallery</span>", journey_title: "My <span>Journey</span>",
        journey_h3_1: "The Beginning", journey_p_1: "My journey into the world of technology began when I first opened a code editor and wrote my very first line of HTML. It was a simple heading tag, but the feeling of creating something out of thin air was magical. From that day forward, I dedicated myself to learning everything I could about web development.",
        journey_h3_2: "Continuous Learning", journey_p_2: "I am a firm believer in lifelong learning. Every day, I try to learn something new, whether it's a new JavaScript framework, a Python library, or a new design trend. I actively participate in coding challenges, read documentation, and collaborate with other developers to constantly improve my skills.",
        journey_h3_3: "Future Goals", journey_p_3: "My ultimate goal is to become a world-class Software Engineer. I dream of building applications that make a real difference in people's lives. I want to create platforms that help students learn better, apps that connect communities, and tools that simplify complex tasks. I am working hard every day to turn these dreams into reality.",
        family_title: "My <span>Family</span>", family_father: "Father", family_father_desc: "My father is my constant support and biggest inspiration. He has always encouraged me to pursue my dreams and taught me the values of hard work and honesty. His guidance helps me navigate through life's challenges.",
        family_mother: "Mother", family_mother_desc: "My mother is the kindest soul who shapes my life with her endless love and care. She is the one who stays awake with me during my exams and celebrates my smallest victories. Her sacrifices and prayers are the foundation of my success.",
        family_brother: "Brother", family_brother_desc: "My younger brother is not just a sibling but my best friend. We share everything from secrets to video games. He brings immense joy to our home, and I always try to be a good role model for him.",
        school_title: "My <span>Education</span>", school_name: "Mirzapur Govt. S.K. Pilot Model High School",
        school_desc: "Established in 1915, Mirzapur Govt. S.K. Pilot Model High School is one of the most historic and prestigious educational institutions in Tangail. Being a student of such a legendary school fills me with immense pride. The environment here constantly inspires me to push my boundaries and excel in both academics and extracurricular activities. The rich history of this institution motivates me to leave my own mark in the world.",
        school_btn: "🌐 Visit School Website →", contact_title: "Let's <span>Connect</span>", contact_desc: "Have a project in mind or just want to say hi? Feel free to reach out to me anytime.", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 Sharan Taj. Designed with ❤️",
        bd_title: "🇧🇩 <span>Bangladesh</span>", bd_history_title: "History & Independence", bd_history_text: "Bangladesh's journey to independence is a story of sacrifice and resilience. The Language Movement of 1952, the Six-Point Demand of 1966, and the historic March 7 speech of 1971 paved the way for the Liberation War. After nine months of bloody war and the sacrifice of 3 million martyrs, Bangladesh achieved victory on December 16, 1971.", bd_symbols_title: "National Symbols", bd_culture_title: "Culture & Diversity", bd_culture_text: "Bangladesh is a land of cultural diversity. With a majority Bengali population, it is home to over 50 indigenous ethnic groups including Chakma, Marma, Tripura, Garo, and Santal. The country celebrates Pahela Baishakh (Bengali New Year), Eid, Durga Puja, Buddha Purnima, and Christmas together, reflecting its secular and inclusive spirit.", bd_geography_title: "Geography & Climate", bd_geography_text: "Bangladesh has a total area of 147,570 sq km and is located in South Asia. It is bordered by India, Myanmar, and the Bay of Bengal. The Tropic of Cancer passes through the middle of the country. The climate is tropical monsoon, with six seasons and distinct winter, summer, and rainy periods.", bd_links_title: "Important Links"
    },
    bn: {
        nav_about: "পরিচিতি", nav_skills: "দক্ষতা", nav_projects_page: "প্রজেক্ট", nav_blog: "ব্লগ", nav_projects: "প্রজেক্ট", nav_gallery: "গ্যালারি", nav_bangladesh: "বাংলাদেশ", nav_journey: "যাত্রা", nav_family: "পরিবার", nav_school: "বিদ্যালয়", nav_contact: "যোগাযোগ", nav_feed: "ফিড",
        hero_subtitle: "সফটওয়্যার ডেভেলপার এবং শিক্ষার্থী", hero_title: "হ্যালো, আমি <span>শরণ তাজ।</span>", hero_desc: "আমি একজন প্রযুক্তিপ্রেমী এবং আধুনিক ওয়েবসাইট তৈরি করতে ভালোবাসি।",
        btn_explore: "আমার জগৎ দেখুন", btn_feed: "ফিডে যান",
        about_title: "আমার <span>পরিচিতি</span>", about_h3_1: "আমি কে?", about_p_1: "আমি মির্জাপুর, টাঙ্গাইলের একজন ১৫ বছর বয়সী প্রযুক্তি প্রেমী। বর্তমানে নবম শ্রেণীতে (বিজ্ঞান) পড়ছি। ওয়েবসাইট তৈরি এবং ডিজিটাল জগৎ explore করতে আমার ভীষণ ভালো লাগে। পর্দার আড়ালে জিনিসগুলো কীভাবে কাজ করে, সেই কৌতূহল থেকেই আমার প্রোগ্রামিং জগতে পদচারণা। আজ সেই কৌতূহল নতুন প্রযুক্তি শেখা এবং কোডের মাধ্যমে বাস্তব সমস্যা সমাধানের এক আজীবন dedication-এ পরিণত হয়েছে। আমি বিশ্বাস করি প্রযুক্তি জীবন বদলে দিতে পারে, এবং আমি সেই পরিবর্তনের অংশ হতে চাই।",
        about_h3_2: "স্কাউট লিডার", about_p_2: "বাংলাদেশ স্কাউটসের একজন গর্বিত পেট্রোল লিডার হিসেবে আমি শৃঙ্খলা, নেতৃত্ব এবং সমাজসেবার প্রকৃত মূল্য শিখেছি। স্কাউটিং আমার চরিত্র গঠন করেছে এবং ধৈর্য ও দায়িত্বের সাথে একটি দলকে কীভাবে পরিচালনা করতে হয় তা শিখিয়েছে। ক্যাম্প আয়োজন হোক বা fellow scout-কে সাহায্য করা, আমি সবসময় আমার সর্বোচ্চটা দেওয়ার চেষ্টা করি। এই নেতৃত্বের গুণাবলী শুধু স্কাউটিংয়েই সীমাবদ্ধ নয়; আমি প্রতিদিন আমার পড়াশোনা, কোডিং প্রকল্প এবং অন্যদের সাথে আমার সম্পর্কে এগুলো প্রয়োগ করি।",
        skills_title: "আমার <span>দক্ষতা</span>", projects_title: "আমার <span>প্রজেক্ট</span>", gallery_title: "আমার <span>গ্যালারি</span>", journey_title: "আমার <span>যাত্রা</span>",
        journey_h3_1: "শুরুর কথা", journey_p_1: "প্রযুক্তির জগতে আমার যাত্রা শুরু হয়েছিল যখন আমি প্রথম একটি কোড এডিটর খুলে HTML-এর প্রথম লাইনটি লিখেছিলাম। এটি একটি সাধারণ হেডিং ট্যাগ ছিল, কিন্তু শূন্য থেকে কিছু তৈরি করার অনুভূতি ছিল জাদুকরী। সেই দিন থেকে, আমি ওয়েব ডেভেলপমেন্ট সম্পর্কে যা কিছু শেখা সম্ভব তা শিখতে নিজেকে উৎসর্গ করেছি।",
        journey_h3_2: "নিরন্তর শেখা", journey_p_2: "আমি আজীবন শেখায় দৃঢ় বিশ্বাসী। প্রতিদিন আমি নতুন কিছু শেখার চেষ্টা করি, তা সে নতুন জাভাস্ক্রিপ্ট ফ্রেমওয়ার্ক হোক, পাইথন লাইব্রেরি হোক বা নতুন ডিজাইন ট্রেন্ড। আমি সক্রিয়ভাবে কোডিং চ্যালেঞ্জে অংশগ্রহণ করি, ডকুমেন্টেশন পড়ি এবং আমার দক্ষতা উন্নত করতে অন্যান্য ডেভেলপারদের সাথে সহযোগিতা করি।",
        journey_h3_3: "ভবিষ্যতের লক্ষ্য", journey_p_3: "আমার চূড়ান্ত লক্ষ্য হল একজন বিশ্বমানের সফটওয়্যার ইঞ্জিনিয়ার হওয়া। আমি এমন অ্যাপ্লিকেশন তৈরি করার স্বপ্ন দেখি যা মানুষের জীবনে সত্যিকারের পরিবর্তন আনবে। আমি এমন প্ল্যাটফর্ম তৈরি করতে চাই যা শিক্ষার্থীদের আরও ভালোভাবে শিখতে সাহায্য করে, এমন অ্যাপ যা সম্প্রদায়কে সংযুক্ত করে এবং এমন টুল যা জটিল কাজকে সহজ করে। আমি এই স্বপ্নগুলোকে বাস্তবে পরিণত করতে প্রতিদিন কঠোর পরিশ্রম করছি।",
        family_title: "আমার <span>পরিবার</span>", family_father: "বাবা", family_father_desc: "আমার বাবা আমার অবিচল সমর্থন এবং সবচেয়ে বড় প্রেরণা। তিনি সবসময় আমার স্বপ্ন অনুসরণ করতে উৎসাহিত করেছেন এবং আমাকে কঠোর পরিশ্রম ও সততার মূল্য শিখিয়েছেন। তাঁর নির্দেশনা আমাকে জীবনের চ্যালেঞ্জগুলো মোকাবেলা করতে সাহায্য করে।",
        family_mother: "মা", family_mother_desc: "আমার মা সবচেয়ে দয়ালু আত্মা, যিনি তাঁর অন্তহীন ভালোবাসা ও যত্ন দিয়ে আমার জীবন গড়ে তোলেন। তিনিই পরীক্ষার সময় আমার সাথে জেগে থাকেন এবং আমার ছোট ছোট জয়গুলো উদযাপন করেন। তাঁর ত্যাগ ও প্রার্থনাই আমার সফলতার ভিত্তি।",
        family_brother: "ভাই", family_brother_desc: "আমার ছোট ভাই শুধু একজন সহোদর নয়, আমার সেরা বন্ধু। আমরা গোপন কথা থেকে শুরু করে ভিডিও গেমস—সবকিছু শেয়ার করি। সে আমাদের ঘরে অপরিসীম আনন্দ নিয়ে আসে, এবং আমি সবসময় তার জন্য একটি ভালো রোল মডেল হওয়ার চেষ্টা করি।",
        school_title: "আমার <span>শিক্ষা</span>", school_name: "মির্জাপুর সরকারি এস.কে. পাইলট মডেল উচ্চ বিদ্যালয়",
        school_desc: "১৯১৫ সালে প্রতিষ্ঠিত, মির্জাপুর সরকারি এস.কে. পাইলট মডেল উচ্চ বিদ্যালয় টাঙ্গাইলের অন্যতম ঐতিহাসিক ও মর্যাদাপূর্ণ শিক্ষাপ্রতিষ্ঠান। এমন একটি কিংবদন্তি স্কুলের ছাত্র হওয়া আমাকে অপরিসীম গর্বে ভরিয়ে দেয়। এখানকার পরিবেশ আমাকে ক্রমাগত আমার সীমা অতিক্রম করতে এবং একাডেমিক ও সহপাঠ্যক্রমিক উভয় ক্ষেত্রেই শ্রেষ্ঠত্ব অর্জন করতে অনুপ্রাণিত করে। এই প্রতিষ্ঠানের সমৃদ্ধ ইতিহাস আমাকে বিশ্বে আমার নিজের ছাপ রাখতে অনুপ্রাণিত করে।",
        school_btn: "🌐 স্কুলের ওয়েবসাইটে যান →", contact_title: "যোগাযোগ <span>করুন</span>", contact_desc: "কোনো প্রজেক্টের আইডিয়া আছে বা শুধু হাই বলতে চান? নির্দ্বিধায় আমার সাথে যোগাযোগ করুন।", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© ২০২৬ শরণ তাজ। ডিজাইন করা হয়েছে ❤️ দিয়ে",
        bd_title: "🇧🇩 <span>বাংলাদেশ</span>", bd_history_title: "ইতিহাস ও স্বাধীনতা", bd_history_text: "বাংলাদেশের স্বাধীনতার যাত্রা ত্যাগ ও সংগ্রামের এক গল্প। ১৯৫২ সালের ভাষা আন্দোলন, ১৯৬৬ সালের ছয় দফা দাবি এবং ১৯৭১ সালের ঐতিহাসিক ৭ই মার্চের ভাষণ মুক্তিযুদ্ধের পথ প্রস্তুত করে। দীর্ঘ নয় মাসের রক্তক্ষয়ী যুদ্ধ এবং ৩০ লাখ শহীদের আত্মত্যাগের বিনিময়ে ১৯৭১ সালের ১৬ ডিসেম্বর বাংলাদেশ চূড়ান্ত বিজয় অর্জন করে।", bd_symbols_title: "জাতীয় প্রতীক", bd_culture_title: "সংস্কৃতি ও বৈচিত্র্য", bd_culture_text: "বাংলাদেশ সাংস্কৃতিক বৈচিত্র্যের এক দেশ। সংখ্যাগরিষ্ঠ বাঙালি জনগোষ্ঠীর পাশাপাশি এখানে চাকমা, মারমা, ত্রিপুরা, গারো, সাঁওতালসহ প্রায় ৫০টিরও বেশি ক্ষুদ্র নৃগোষ্ঠী বসবাস করে। পহেলা বৈশাখ, ঈদ, দুর্গাপূজা, বুদ্ধ পূর্ণিমা ও বড়দিন—সব উৎসবই এখানে একসাথে পালিত হয়, যা দেশের অসাম্প্রদায়িক ও inclusiva চেতনার প্রতিফলন।", bd_geography_title: "ভূগোল ও জলবায়ু", bd_geography_text: "বাংলাদেশের মোট আয়তন ১,৪৭,৫৭০ বর্গকিলোমিটার এবং এটি দক্ষিণ এশিয়ায় অবস্থিত। এর সীমান্তে রয়েছে ভারত, মিয়ানমার ও বঙ্গোপসাগর। কর্কটক্রান্তি রেখা দেশের মাঝখান দিয়ে অতিক্রম করেছে। জলবায়ু ক্রান্তীয় মৌসুমী, এখানে ছয়টি ঋতু এবং শীত, গ্রীষ্ম ও বর্ষার স্পষ্ট বিভাজন রয়েছে।", bd_links_title: "গুরুত্বপূর্ণ লিংক"
    },
    hi: { nav_about: "परिचय", nav_skills: "कौशल", nav_projects_page: "प्रोजेक्ट्स", nav_blog: "ब्लॉग", nav_projects: "प्रोजेक्ट्स", nav_gallery: "गैलरी", nav_bangladesh: "बांग्लादेश", nav_journey: "यात्रा", nav_family: "परिवार", nav_school: "स्कूल", nav_contact: "संपर्क", nav_feed: "फ़ीड", hero_subtitle: "सॉफ्टवेयर डेवलपर और छात्र", hero_title: "हैलो, मैं <span>शरण ताज हूँ।</span>", hero_desc: "एक भावुक डेवलपर और स्काउट लीडर जो आधुनिक वेब अनुभव बनाता है।", btn_explore: "मेरी दुनिया देखें", btn_feed: "फ़ीड देखें", about_title: "मेरे <span>बारे में</span>", about_h3_1: "मैं कौन हूँ?", about_p_1: "मैं मिर्जापुर, टांगाइल से 15 साल का तकनीक प्रेमी हूँ। कक्षा 9 (विज्ञान) में पढ़ता हूँ।", about_h3_2: "स्काउट लीडर", about_p_2: "बांग्लादेश स्काउट्स में एक गर्वित पेट्रोल लीडर के रूप में, मैंने अनुशासन, नेतृत्व और समुदाय की सेवा करने का सच्चा मूल्य सीखा है।", skills_title: "मेरे <span>कौशल</span>", projects_title: "मेरे <span>प्रोजेक्ट्स</span>", gallery_title: "मेरी <span>गैलरी</span>", journey_title: "मेरी <span>यात्रा</span>", journey_h3_1: "शुरुआत", journey_p_1: "तकनीक की दुनिया में मेरी यात्रा तब शुरू हुई जब मैंने पहली बार कोड एडिटर खोला और HTML की अपनी पहली पंक्ति लिखी।", journey_h3_2: "निरंतर सीखना", journey_p_2: "मैं आजीवन सीखने में दृढ़ विश्वास रखता हूं। हर दिन, मैं कुछ नया सीखने की कोशिश करता हूं।", journey_h3_3: "भविष्य के लक्ष्य", journey_p_3: "मेरा अंतिम लक्ष्य एक विश्व स्तरीय सॉफ्टवेयर इंजीनियर बनना है।", family_title: "मेरा <span>परिवार</span>", family_father: "पिता", family_father_desc: "मेरे पिता मेरा निरंतर समर्थन और सबसे बड़ी प्रेरणा हैं।", family_mother: "माता", family_mother_desc: "मेरी माँ सबसे दयालु आत्मा हैं जो अपने अंतहीन प्यार से मेरा जीवन बनाती हैं।", family_brother: "भाई", family_brother_desc: "मेरा छोटा भाई सिर्फ एक भाई नहीं, मेरा सबसे अच्छा दोस्त है।", school_title: "मेरी <span>शिक्षा</span>", school_name: "मिर्जापुर सरकारी एस.के. पायलट मॉडल हाई स्कूल", school_desc: "1915 में स्थापित, यह टांगाइल के सबसे ऐतिहासिक और प्रतिष्ठित स्कूलों में से एक है।", school_btn: "🌐 स्कूल वेबसाइट देखें →", contact_title: "संपर्क <span>करें</span>", contact_desc: "कोई प्रोजेक्ट आइडिया है या बस नमस्ते कहना चाहते हैं? मुझसे संपर्क करें!", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 शरण ताज।", bd_title: "🇧🇩 <span>बांग्लादेश</span>", bd_history_title: "इतिहास और स्वतंत्रता", bd_history_text: "बांग्लादेश की स्वतंत्रता की यात्रा बलिदान और संघर्ष की कहानी है। 1952 का भाषा आंदोलन, 1966 की छह-सूत्री मांग और 1971 का ऐतिहासिक 7 मार्च का भाषण मुक्ति युद्ध का मार्ग प्रशस्त किया। नौ महीने के रक्तपातपूर्ण युद्ध और 30 लाख शहीदों के बलिदान के बाद 16 दिसंबर 1971 को बांग्लादेश को विजय मिली।", bd_symbols_title: "राष्ट्रीय प्रतीक", bd_culture_title: "संस्कृति और विविधता", bd_culture_text: "बांग्लादेश सांस्कृतिक विविधता का देश है। बहुसंख्यक बंगाली आबादी के साथ यहां चाकमा, मारमा, त्रिपुरा, गारो, संताल सहित 50 से अधिक स्वदेशी जनजातियां रहती हैं।", bd_geography_title: "भूगोल और जलवायु", bd_geography_text: "बांग्लादेश का कुल क्षेत्रफल 1,47,570 वर्ग किमी है और यह दक्षिण एशिया में स्थित है।", bd_links_title: "महत्वपूर्ण लिंक" },
    ar: { nav_about: "من أنا", nav_skills: "مهارات", nav_projects_page: "المشاريع", nav_blog: "مدونة", nav_projects: "المشاريع", nav_gallery: "معرض الصور", nav_bangladesh: "بنغلاديش", nav_journey: "رحلة", nav_family: "عائلة", nav_school: "مدرسة", nav_contact: "اتصال", nav_feed: "التغذية", hero_subtitle: "مطور برمجيات وطالب", hero_title: "مرحباً، أنا <span>شاران تاج.</span>", hero_desc: "مطور شغوف وقائد كشافة يصنع تجارب ويب حديثة.", btn_explore: "استكشف عالمي", btn_feed: "زيارة التغذية", about_title: "عن <span>نفسي</span>", about_h3_1: "من أنا؟", about_p_1: "أنا شاب من ميرزابور، تانغيل، عمري 15 عامًا. أدرس في الصف التاسع (العلوم).", about_h3_2: "قائد كشافة", about_p_2: "بصفتي قائد دورية فخور في كشافة بنغلاديش، تعلمت الانضباط والقيادة.", skills_title: " <span>مهاراتي</span>", projects_title: " <span>مشاريعي</span>", gallery_title: " <span>معرضي</span>", journey_title: " <span>رحلتي</span>", journey_h3_1: "البداية", journey_p_1: "بدأت رحلتي إلى عالم التكنولوجيا عندما فتحت محرر الأكواد وكتبت أول سطر من HTML.", journey_h3_2: "التعلم المستمر", journey_p_2: "أنا مؤمن بشدة بالتعلم مدى الحياة. كل يوم، أحاول تعلم شيء جديد.", journey_h3_3: "أهداف المستقبل", journey_p_3: "هدفي النهائي هو أن أصبح مهندس برمجيات عالمي المستوى.", family_title: " <span>عائلتي</span>", family_father: "الأب", family_father_desc: "والدي هو دعمي المستمر وإلهامي الأكبر.", family_mother: "الأم", family_mother_desc: "أمي هي أطيب روح تشكل حياتي بحبها اللامحدود.", family_brother: "الأخ", family_brother_desc: "أخي الصغير ليس مجرد شقيق بل أفضل صديق لي.", school_title: " <span>تعليمي</span>", school_name: "مدرسة ميرزابور الثانوية", school_desc: "تأسست عام 1915، وهي من أعرق المدارس في تانغيل.", school_btn: "🌐 زيارة موقع المدرسة →", contact_title: "دعنا <span>نتواصل</span>", contact_desc: "هل لديك فكرة مشروع أو تريد فقط أن تقول مرحباً؟", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 شاران تاج.", bd_title: "🇧🇩 <span>بنغلاديش</span>", bd_history_title: "التاريخ والاستقلال", bd_history_text: "رحلة بنغلاديش إلى الاستقلال قصة تضحية وصمود. حركة اللغة عام 1952، ومطلب النقاط الست عام 1966، وخطاب 7 مارس التاريخي عام 1971 مهدت الطريق لحرب التحرير.", bd_symbols_title: "الرموز الوطنية", bd_culture_title: "الثقافة والتنوع", bd_culture_text: "بنغلاديش أرض التنوع الثقافي. إلى جانب الأغلبية البنغالية، تضم أكثر من 50 مجموعة عرقية أصلية.", bd_geography_title: "الجغرافيا والمناخ", bd_geography_text: "تبلغ مساحة بنغلاديش 147,570 كيلومترًا مربعًا وتقع في جنوب آسيا.", bd_links_title: "روابط مهمة" },
    es: { nav_about: "Acerca", nav_skills: "Habilidades", nav_projects_page: "Proyectos", nav_blog: "Blog", nav_projects: "Proyectos", nav_gallery: "Galería", nav_bangladesh: "Bangladesh", nav_journey: "Viaje", nav_family: "Familia", nav_school: "Escuela", nav_contact: "Contacto", nav_feed: "Social", hero_subtitle: "Desarrollador y Estudiante", hero_title: "Hola, soy <span>Sharan Taj.</span>", hero_desc: "Un desarrollador apasionado y líder scout creando experiencias web modernas.", btn_explore: "Explorar", btn_feed: "Ver Feed", about_title: "Sobre <span>Mí</span>", about_h3_1: "¿Quién soy?", about_p_1: "Soy un entusiasta de la tecnología de 15 años de Mirzapur, Tangail.", about_h3_2: "Líder Scout", about_p_2: "Como orgulloso Líder de Patrulla en Bangladesh Scouts, he aprendido disciplina y liderazgo.", skills_title: "Mis <span>Habilidades</span>", projects_title: "Mis <span>Proyectos</span>", gallery_title: "Mi <span>Galería</span>", journey_title: "Mi <span>Viaje</span>", journey_h3_1: "El Comienzo", journey_p_1: "Mi viaje al mundo de la tecnología comenzó cuando abrí un editor de código y escribí mi primera línea de HTML.", journey_h3_2: "Aprendizaje Continuo", journey_p_2: "Creo firmemente en el aprendizaje permanente. Cada día intento aprender algo nuevo.", journey_h3_3: "Metas Futuras", journey_p_3: "Mi objetivo final es convertirme en un Ingeniero de Software de clase mundial.", family_title: "Mi <span>Familia</span>", family_father: "Padre", family_father_desc: "Mi padre es mi apoyo constante y mi mayor inspiración.", family_mother: "Madre", family_mother_desc: "Mi madre es el alma más bondadosa que da forma a mi vida.", family_brother: "Hermano", family_brother_desc: "Mi hermano menor no es solo un hermano sino mi mejor amigo.", school_title: "Mi <span>Educación</span>", school_name: "Escuela Secundaria Mirzapur", school_desc: "Fundada en 1915, es una de las instituciones educativas más históricas de Tangail.", school_btn: "🌐 Visitar Escuela →", contact_title: "Vamos a <span>Conectar</span>", contact_desc: "¿Tienes un proyecto en mente o solo quieres saludar? ¡No dudes en contactarme!", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 Sharan Taj.", bd_title: "🇧🇩 <span>Bangladesh</span>", bd_history_title: "Historia e Independencia", bd_history_text: "El viaje de Bangladesh hacia la independencia es una historia de sacrificio y resiliencia. El Movimiento Lingüístico de 1952, la Demanda de Seis Puntos de 1966 y el histórico discurso del 7 de marzo de 1971 allanaron el camino para la Guerra de Liberación.", bd_symbols_title: "Símbolos Nacionales", bd_culture_title: "Cultura y Diversidad", bd_culture_text: "Bangladesh es una tierra de diversidad cultural. Con una mayoría bengalí, alberga más de 50 grupos étnicos indígenas.", bd_geography_title: "Geografía y Clima", bd_geography_text: "Bangladesh tiene un área total de 147,570 km² y está ubicado en el sur de Asia.", bd_links_title: "Enlaces Importantes" },
    fr: { nav_about: "À propos", nav_skills: "Compétences", nav_projects_page: "Projets", nav_blog: "Blog", nav_projects: "Projets", nav_gallery: "Galerie", nav_bangladesh: "Bangladesh", nav_journey: "Voyage", nav_family: "Famille", nav_school: "École", nav_contact: "Contact", nav_feed: "Flux", hero_subtitle: "Développeur et Étudiant", hero_title: "Salut, je suis <span>Sharan Taj.</span>", hero_desc: "Un développeur passionné et chef scout créant des expériences web modernes.", btn_explore: "Explorer", btn_feed: "Voir le Flux", about_title: "À <span>Propos</span>", about_h3_1: "Qui suis-je?", about_p_1: "Je suis un passionné de technologie de 15 ans de Mirzapur, Tangail.", about_h3_2: "Chef Scout", about_p_2: "En tant que fier chef de patrouille aux Scouts du Bangladesh, j'ai appris la discipline et le leadership.", skills_title: "Mes <span>Compétences</span>", projects_title: "Mes <span>Projets</span>", gallery_title: "Ma <span>Galerie</span>", journey_title: "Mon <span>Voyage</span>", journey_h3_1: "Le Début", journey_p_1: "Mon voyage dans le monde de la technologie a commencé lorsque j'ai ouvert un éditeur de code et écrit ma première ligne de HTML.", journey_h3_2: "Apprentissage Continu", journey_p_2: "Je crois fermement à l'apprentissage tout au long de la vie. Chaque jour, j'essaie d'apprendre quelque chose de nouveau.", journey_h3_3: "Objectifs Futurs", journey_p_3: "Mon objectif ultime est de devenir un ingénieur logiciel de classe mondiale.", family_title: "Ma <span>Famille</span>", family_father: "Père", family_father_desc: "Mon père est mon soutien constant et ma plus grande inspiration.", family_mother: "Mère", family_mother_desc: "Ma mère est l'âme la plus gentille qui façonne ma vie.", family_brother: "Frère", family_brother_desc: "Mon jeune frère n'est pas seulement un frère mais mon meilleur ami.", school_title: "Mon <span>Éducation</span>", school_name: "Lycée de Mirzapur", school_desc: "Fondé en 1915, c'est l'un des établissements les plus historiques de Tangail.", school_btn: "🌐 Visiter l'École →", contact_title: "Entrons en <span>Contact</span>", contact_desc: "Vous avez un projet en tête ou vous voulez juste dire bonjour ? N'hésitez pas à me contacter.", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 Sharan Taj.", bd_title: "🇧🇩 <span>Bangladesh</span>", bd_history_title: "Histoire et Indépendance", bd_history_text: "Le voyage du Bangladesh vers l'indépendance est une histoire de sacrifice et de résilience. Le Mouvement linguistique de 1952, la Demande en six points de 1966 et le discours historique du 7 mars 1971 ont ouvert la voie à la guerre de libération.", bd_symbols_title: "Symboles Nationaux", bd_culture_title: "Culture et Diversité", bd_culture_text: "Le Bangladesh est une terre de diversité culturelle. Avec une majorité bengalie, il abrite plus de 50 groupes ethniques autochtones.", bd_geography_title: "Géographie et Climat", bd_geography_text: "Le Bangladesh a une superficie totale de 147 570 km² et est situé en Asie du Sud.", bd_links_title: "Liens Importants" },
    de: { nav_about: "Über", nav_skills: "Fähigkeiten", nav_projects_page: "Projekte", nav_blog: "Blog", nav_projects: "Projekte", nav_gallery: "Galerie", nav_bangladesh: "Bangladesch", nav_journey: "Reise", nav_family: "Familie", nav_school: "Schule", nav_contact: "Kontakt", nav_feed: "Feed", hero_subtitle: "Entwickler & Student", hero_title: "Hallo, ich bin <span>Sharan Taj.</span>", hero_desc: "Ein leidenschaftlicher Entwickler und Pfadfinderleiter, der moderne Web-Erlebnisse schafft.", btn_explore: "Erkunden", btn_feed: "Feed ansehen", about_title: "Über <span>Mich</span>", about_h3_1: "Wer bin ich?", about_p_1: "Ich bin ein 15-jähriger Technikbegeisterter aus Mirzapur, Tangail.", about_h3_2: "Pfadfinderleiter", about_p_2: "Als stolzer Patrouillenleiter bei Bangladesh Scouts habe ich Disziplin und Führung gelernt.", skills_title: "Meine <span>Fähigkeiten</span>", projects_title: "Meine <span>Projekte</span>", gallery_title: "Meine <span>Galerie</span>", journey_title: "Meine <span>Reise</span>", journey_h3_1: "Der Anfang", journey_p_1: "Meine Reise in die Welt der Technologie begann, als ich zum ersten Mal einen Code-Editor öffnete und meine erste HTML-Zeile schrieb.", journey_h3_2: "Kontinuierliches Lernen", journey_p_2: "Ich glaube fest an lebenslanges Lernen. Jeden Tag versuche ich, etwas Neues zu lernen.", journey_h3_3: "Zukünftige Ziele", journey_p_3: "Mein ultimatives Ziel ist es, ein erstklassiger Softwareentwickler zu werden.", family_title: "Meine <span>Familie</span>", family_father: "Vater", family_father_desc: "Mein Vater ist meine ständige Unterstützung und meine größte Inspiration.", family_mother: "Mutter", family_mother_desc: "Meine Mutter ist die netteste Seele, die mein Leben prägt.", family_brother: "Bruder", family_brother_desc: "Mein jüngerer Bruder ist nicht nur ein Geschwisterkind, sondern mein bester Freund.", school_title: "Meine <span>Bildung</span>", school_name: "Mirzapur Gymnasium", school_desc: "Die 1915 gegründete Schule ist eine der historischsten in Tangail.", school_btn: "🌐 Schule Besuchen →", contact_title: "Lass uns <span>Verbinden</span>", contact_desc: "Haben Sie ein Projekt im Sinn oder möchten Sie einfach nur Hallo sagen? Kontaktieren Sie mich jederzeit!", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 Sharan Taj.", bd_title: "🇧🇩 <span>Bangladesch</span>", bd_history_title: "Geschichte & Unabhängigkeit", bd_history_text: "Bangladeschs Weg zur Unabhängigkeit ist eine Geschichte von Opfer und Widerstandsfähigkeit. Die Sprachbewegung von 1952, die Sechs-Punkte-Forderung von 1966 und die historische Rede vom 7. März 1971 ebneten den Weg für den Befreiungskrieg.", bd_symbols_title: "Nationale Symbole", bd_culture_title: "Kultur & Vielfalt", bd_culture_text: "Bangladesch ist ein Land der kulturellen Vielfalt. Mit einer bengalischen Mehrheit beherbergt es über 50 indigene ethnische Gruppen.", bd_geography_title: "Geographie & Klima", bd_geography_text: "Bangladesch hat eine Gesamtfläche von 147.570 km² und liegt in Südasien.", bd_links_title: "Wichtige Links" },
    ja: { nav_about: "私について", nav_skills: "スキル", nav_projects_page: "プロジェクト", nav_blog: "ブログ", nav_projects: "プロジェクト", nav_gallery: "ギャラリー", nav_bangladesh: "バングラデシュ", nav_journey: "旅", nav_family: "家族", nav_school: "学校", nav_contact: "連絡先", nav_feed: "フィード", hero_subtitle: "開発者＆学生", hero_title: "こんにちは、<span>シャラン・タージ</span>です。", hero_desc: "モダンなウェブ体験を構築する情熱的な開発者兼スカウトリーダー。", btn_explore: "探索する", btn_feed: "フィードへ", about_title: "私に<span>ついて</span>", about_h3_1: "私は誰？", about_p_1: "私はミルザプール、タンガイル出身の15歳のテクノロジー愛好家です。", about_h3_2: "スカウトリーダー", about_p_2: "バングラデシュスカウトの誇り高きパトロールリーダーとして、規律とリーダーシップを学びました。", skills_title: "私の<span>スキル</span>", projects_title: "私の<span>プロジェクト</span>", gallery_title: "私の<span>ギャラリー</span>", journey_title: "私の<span>旅</span>", journey_h3_1: "始まり", journey_p_1: "テクノロジーの世界への私の旅は、初めてコードエディタを開き、HTMLの最初の行を書いたときに始まりました。", journey_h3_2: "継続的な学習", journey_p_2: "私は生涯学習を固く信じています。毎日、何か新しいことを学ぶようにしています。", journey_h3_3: "将来の目標", journey_p_3: "私の最終目標は、世界クラスのソフトウェアエンジニアになることです。", family_title: "私の<span>家族</span>", family_father: "父", family_father_desc: "父は私の絶え間ない支えであり、最大のインスピレーションです。", family_mother: "母", family_mother_desc: "母は無限の愛で私の人生を形作る最も優しい人です。", family_brother: "弟", family_brother_desc: "弟は単なる兄弟ではなく、私の親友です。", school_title: "私の<span>教育</span>", school_name: "ミルザプール政府S.K.パイロットモデル高校", school_desc: "1915年に設立された、タンガイルで最も歴史のある学校の一つです。", school_btn: "🌐 学校サイトへ →", contact_title: "つながり<span>ましょう</span>", contact_desc: "プロジェクトのアイデアがありますか？お気軽にご連絡ください！", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 シャラン・タージ。", bd_title: "🇧🇩 <span>バングラデシュ</span>", bd_history_title: "歴史と独立", bd_history_text: "バングラデシュの独立への道は犠牲と忍耐の物語です。1952年の言語運動、1966年の六項目要求、1971年の歴史的な3月7日の演説が解放戦争への道を開きました。", bd_symbols_title: "国家のシンボル", bd_culture_title: "文化と多様性", bd_culture_text: "バングラデシュは文化的多様性の国です。ベンガル人が多数を占める一方、チャクマ、マルマ、トリプラ、ガロ、サンタルなど50以上の先住民族グループが住んでいます。", bd_geography_title: "地理と気候", bd_geography_text: "バングラデシュの総面積は147,570平方キロメートルで、南アジアに位置します。", bd_links_title: "重要なリンク" },
    ru: { nav_about: "Обо мне", nav_skills: "Навыки", nav_projects_page: "Проекты", nav_blog: "Блог", nav_projects: "Проекты", nav_gallery: "Галерея", nav_bangladesh: "Бангладеш", nav_journey: "Путь", nav_family: "Семья", nav_school: "Школа", nav_contact: "Контакты", nav_feed: "Лента", hero_subtitle: "Разработчик и Студент", hero_title: "Привет, я <span>Шаран Тадж.</span>", hero_desc: "Страстный разработчик и скаут-лидер, создающий современные веб-интерфейсы.", btn_explore: "Исследовать", btn_feed: "Смотреть Ленту", about_title: "Обо <span>мне</span>", about_h3_1: "Кто я?", about_p_1: "Я 15-летний энтузиаст технологий из Мирзапура, Тангайл.", about_h3_2: "Скаут-Лидер", about_p_2: "Как гордый лидер патруля в скаутах Бангладеш, я научился дисциплине и лидерству.", skills_title: "Мои <span>Навыки</span>", projects_title: "Мои <span>Проекты</span>", gallery_title: "Моя <span>Галерея</span>", journey_title: "Мой <span>Путь</span>", journey_h3_1: "Начало", journey_p_1: "Мой путь в мир технологий начался, когда я впервые открыл редактор кода и написал свою первую строку HTML.", journey_h3_2: "Непрерывное обучение", journey_p_2: "Я твердо верю в обучение на протяжении всей жизни. Каждый день я стараюсь узнать что-то новое.", journey_h3_3: "Цели на будущее", journey_p_3: "Моя конечная цель — стать разработчиком программного обеспечения мирового класса.", family_title: "Моя <span>Семья</span>", family_father: "Отец", family_father_desc: "Мой отец — моя постоянная поддержка и величайшее вдохновение.", family_mother: "Мать", family_mother_desc: "Моя мама — самая добрая душа, которая формирует мою жизнь.", family_brother: "Брат", family_brother_desc: "Мой младший брат — не просто брат, а мой лучший друг.", school_title: "Мое <span>Образование</span>", school_name: "Школа Мирзапура", school_desc: "Основанная в 1915 году, это одно из самых исторических учебных заведений Тангайла.", school_btn: "🌐 Сайт Школы →", contact_title: "Давайте <span>Свяжемся</span>", contact_desc: "Есть идея проекта или просто хотите поздороваться? Не стесняйтесь обращаться ко мне в любое время!", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 Шаран Тадж.", bd_title: "🇧🇩 <span>Бангладеш</span>", bd_history_title: "История и Независимость", bd_history_text: "Путь Бангладеш к независимости — это история жертв и стойкости. Языковое движение 1952 года, требование шести пунктов 1966 года и историческая речь 7 марта 1971 года проложили путь к Освободительной войне.", bd_symbols_title: "Национальные Символы", bd_culture_title: "Культура и Разнообразие", bd_culture_text: "Бангладеш — страна культурного разнообразия. Наряду с бенгальским большинством здесь проживает более 50 коренных этнических групп.", bd_geography_title: "География и Климат", bd_geography_text: "Общая площадь Бангладеш составляет 147 570 кв. км, и он расположен в Южной Азии.", bd_links_title: "Важные Ссылки" },
    zh: { nav_about: "关于", nav_skills: "技能", nav_projects_page: "项目", nav_blog: "博客", nav_projects: "项目", nav_gallery: "相册", nav_bangladesh: "孟加拉国", nav_journey: "旅程", nav_family: "家庭", nav_school: "学校", nav_contact: "联系", nav_feed: "社交", hero_subtitle: "开发者与学生", hero_title: "你好，我是<span>沙兰·塔吉。</span>", hero_desc: "一位充满激情的开发者兼童军领袖，致力于构建现代网络体验。", btn_explore: "探索", btn_feed: "访问社交", about_title: "关于<span>我</span>", about_h3_1: "我是谁？", about_p_1: "我是来自米尔扎普尔、坦盖尔的15岁技术爱好者。", about_h3_2: "童军领袖", about_p_2: "作为孟加拉国童军自豪的巡逻队长，我学会了纪律和领导力。", skills_title: "我的<span>技能</span>", projects_title: "我的<span>项目</span>", gallery_title: "我的<span>相册</span>", journey_title: "我的<span>旅程</span>", journey_h3_1: "开始", journey_p_1: "我的科技之旅始于第一次打开代码编辑器并写下第一行 HTML。", journey_h3_2: "持续学习", journey_p_2: "我坚信终身学习。每天我都会尝试学习新东西。", journey_h3_3: "未来目标", journey_p_3: "我的最终目标是成为一名世界级的软件工程师。", family_title: "我的<span>家庭</span>", family_father: "父亲", family_father_desc: "我的父亲是我坚定的支持者和最大的灵感来源。", family_mother: "母亲", family_mother_desc: "我的母亲是最善良的人，她用无尽的爱塑造了我的生活。", family_brother: "兄弟", family_brother_desc: "我的弟弟不仅是兄弟，更是我最好的朋友。", school_title: "我的<span>教育</span>", school_name: "米尔扎普尔政府S.K.试点模范高中", school_desc: "成立于1915年，是坦盖尔最具历史底蕴的学校之一。", school_btn: "🌐 访问学校网站 →", contact_title: "让我们<span>联系</span>", contact_desc: "有项目想法还是只想打个招呼？随时联系我！", contact_btn: "✉️ sharantajst@gmail.com", footer_text: "© 2026 沙兰·塔吉。", bd_title: "🇧🇩 <span>孟加拉国</span>", bd_history_title: "历史与独立", bd_history_text: "孟加拉国的独立之路是牺牲与坚韧的故事。1952年语言运动、1966年六点要求以及1971年历史性的3月7日演讲为解放战争铺平了道路。", bd_symbols_title: "国家象征", bd_culture_title: "文化与多样性", bd_culture_text: "孟加拉国是文化多样性的国度。除了占多数的孟加拉人外，这里还居住着50多个原住民族群。", bd_geography_title: "地理与气候", bd_geography_text: "孟加拉国总面积147,570平方公里，位于南亚。", bd_links_title: "重要链接" }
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
    const cardMappings = [
        { id: 'about', els: [document.querySelectorAll('#about .card .type-effect')[0], document.querySelectorAll('#about .card .type-effect')[1]] },
        { id: 'journey', els: [document.querySelectorAll('#journey .card .type-effect')[0], document.querySelectorAll('#journey .card .type-effect')[1], document.querySelectorAll('#journey .card .type-effect')[2]] },
        { id: 'family', els: [document.querySelectorAll('#family .card .type-effect')[0], document.querySelectorAll('#family .card .type-effect')[1], document.querySelectorAll('#family .card .type-effect')[2]] },
        { id: 'school', els: [document.querySelectorAll('#school .card .type-effect')[0]] }
    ];
    cardMappings.forEach(section => {
        section.els.forEach((el, index) => {
            if (!el) return;
            let newText = "";
            if (section.id === 'about') newText = index === 0 ? dict.about_p_1 : dict.about_p_2;
            if (section.id === 'journey') newText = index === 0 ? dict.journey_p_1 : (index === 1 ? dict.journey_p_2 : dict.journey_p_3);
            if (section.id === 'family') newText = index === 0 ? dict.family_father_desc : (index === 1 ? dict.family_mother_desc : dict.family_brother_desc);
            if (section.id === 'school') newText = dict.school_desc;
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
    localStorage.setItem('portfolio_lang', lang);
}

function typeText(element) {
    const text = element.getAttribute('data-text');
    if (!text) return;
    element.innerHTML = '';
    element.classList.add('typing-cursor');
    let index = 0;
    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, 10);
        } else {
            element.classList.remove('typing-cursor');
        }
    }
    type();
}

window.addEventListener('scroll', reveal);
function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var j = 0; j < reveals.length; j++) {
        var windowheight = window.innerHeight;
        var revealtop = reveals[j].getBoundingClientRect().top;
        var revealpoint = 100;
        if (revealtop < windowheight - revealpoint) {
            reveals[j].classList.add('active');
            const typeEls = reveals[j].querySelectorAll('.type-effect');
            typeEls.forEach(el => {
                if (!el.classList.contains('typed-done') && el.getAttribute('data-text')) {
                    el.classList.add('typed-done');
                    typeText(el);
                }
            });
            if (reveals[j].querySelector('.skill-fill')) animateSkillBars();
        }
    }
}

if (isDesktop) {
    document.querySelectorAll('.card, .bd-card').forEach(card => {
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

// Auto Music
const audio = document.getElementById('bgMusic');
let hasPlayed = false;
function playMusicOnFirstClick() {
    if (!hasPlayed) {
        audio.play().then(() => { hasPlayed = true; }).catch(e => console.log(e));
    }
}
document.addEventListener('click', playMusicOnFirstClick);
document.addEventListener('touchstart', playMusicOnFirstClick);

// Particles
const canvas = document.getElementById('particles-js');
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

// ===== Scroll Progress Bar & Back to Top =====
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
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Share Function =====
function sharePage() {
    const shareData = {
        title: 'Sharan Taj | Portfolio',
        text: 'Check out my portfolio website!',
        url: 'https://sharantaj.podu.dev'
    };
    if (navigator.share) {
        navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareData.url).then(() => {
            showToast('🔗 Link copied to clipboard!');
        }).catch(() => { prompt('Copy this link:', shareData.url); });
    } else {
        prompt('Copy this link:', shareData.url);
    }
}

// ===== Print CV Function =====
function printCV() {
    window.print();
}

// ===== Toast Notification =====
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

// ===== Contact Form AJAX Submit =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerText = 'Sending...';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) {
                showToast('✅ Message sent successfully!');
                contactForm.reset();
            } else {
                showToast('❌ Failed to send. Please try again.');
            }
        } catch (err) {
            showToast('❌ Network error. Please try again.');
        } finally {
            btn.disabled = false;
            btn.innerText = originalText;
        }
    });
}

// Restore saved settings
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('portfolio_theme_mode') || 'cyberpunk';
    changeTheme(savedTheme);
    document.getElementById('themeSelect').value = savedTheme;
    const savedAccent = localStorage.getItem('portfolio_accent') || 'purple';
    changeAccent(savedAccent);
    document.getElementById('colorSelect').value = savedAccent;
    const savedLang = localStorage.getItem('portfolio_lang') || 'en';
    document.getElementById('langSelect').value = savedLang;
    if (sessionStorage.getItem('portfolio_intro_seen') === 'true') changeLanguage(savedLang);
    else setTimeout(() => changeLanguage(savedLang), 3100);
});
