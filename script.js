const themeToggleBtn = document.getElementById('theme-toggle');
const langToggleBtn = document.getElementById('lang-toggle');
const bodyElement = document.body;
const htmlElement = document.documentElement;
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');
const skillCards = document.querySelectorAll('.skill-card');

let currentLang = localStorage.getItem('portfolio_lang') || 'en';

const translations = {
    en: {
        nav_about: "About",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_hobbies: "Hobbies",
        nav_contact: "Contact",

        hero_greeting: "Hello, I'm",
        hero_name: "Ramez Anwar Abu Ramadan",
        hero_title: "Software Engineering Student",
        hero_bio: "I am a Software Engineering student at the World Islamic Sciences and Education University (WISE) in Amman, Jordan, expecting to graduate in 2027. My interests include responsive web development, relational database design, and web application security. Through 42 Amman training and team projects, I have developed practical problem-solving and collaboration skills. I am seeking a software engineering internship.",
        btn_work: "View My Work",
        btn_contact: "Get In Touch",

        btn_cv: "View My CV ↗",

        proj2_title: "42 Piscine Cybersecurity",

        proj1_title: "Ghurair — Interactive Web Security Labs",

        project_link: "View on GitHub ↗",

        skills_title: "Technical Skills",
        what_i_do: "What I Do:",

        skill1_title: "Frontend Web",
        skill1_stack: "<strong>Core Stack:</strong> HTML5, CSS3, JavaScript, React, Tailwind CSS, Responsive Design",
        skill1_item1: "Build clean, responsive user interfaces that adapt smoothly across desktop and mobile devices.",
        skill1_item2: "Structure accessible, semantic HTML and build modern layouts with CSS, Flexbox, and Grid.",
        skill1_item3: "Build interactive interfaces with JavaScript and apply foundational React and Tailwind CSS skills.",

        skill2_title: "Programming & Backend",
        skill2_stack: "<strong>Core Stack:</strong> C, C++, Java, Python, PHP, SQL",
        skill2_item1: "Develop server-side web logic and connect applications to relational MySQL databases using PHP and SQL.",
        skill2_item2: "Practice low-level programming in C/C++ and object-oriented programming in Java and Python.",
        skill2_item3: "Solve complex algorithmic and data-structure challenges under competitive constraints.",

        skill3_title: "Tools & Environment",
        skill3_stack: "<strong>Core Stack:</strong> Linux / Unix Shell, Git & GitHub, VS Code, XAMPP, Jira, MySQL Workbench",
        skill3_item1: "Navigate Linux/Unix environments, manage file permissions, and write Bash scripts to automate workflows.",
        skill3_item2: "Manage source code repositories, branching, and team collaboration cleanly with Git and GitHub.",
        skill3_item3: "Configure local development servers (XAMPP), design schemas in MySQL Workbench, and organize agile sprints in Jira.",

        skill4_title: "Software Engineering",
        skill4_stack: "<strong>Core Stack:</strong> System Architecture, SRS Documentation, UML / DFD Modeling (Visual Paradigm), Problem Solving",
        skill4_item1: "Analyze project requirements and write complete Software Requirements Specification (SRS) documents.",
        skill4_item2: "Design system architectures, Use Case diagrams, Activity diagrams, and Data Flow Diagrams (DFDs) in Visual Paradigm.",
        skill4_item3: "Plan end-to-end database schemas and translate real-world problems into structured technical solutions.",

        projects_title: "Project Showcase",
        proj2_tag: "42 Cybersecurity • Practical Training",
        proj2_desc: "Hands-on cybersecurity training focused on web development, Linux environments, networking, and application security.<br><strong>• Shell & Git:</strong> Linux CLI, Bash scripting, file permissions, and version control.<br><strong>• Web Development:</strong> Semantic HTML, modern CSS, JavaScript, and DOM manipulation.<br><strong>• Cybersecurity:</strong> Networking, cryptography, OSINT, and web security challenges.<br><strong>• Security Practice:</strong> CTF challenges, vulnerability analysis, and remediation in authorized training environments.",

        proj1_tag: "Team Project • Web Security",
        proj1_desc: "An interactive educational platform demonstrating IDOR, Prototype Pollution, and Race Condition vulnerabilities through vulnerable and fixed modes.<br><strong>My role:</strong> front-end development, UI/UX, responsive lab interfaces, and JavaScript integration.",

        proj3_tag: "Academic Project • Front-End Developer",
        proj3_title: "Campus-Connect",
        proj3_desc: "A university events platform for discovering campus activities, registering for events, and managing event information.<br><strong>My role:</strong> responsive front-end development using HTML and CSS, with collaborative Git and GitHub workflows.",

        hobbies_title: "Hobbies & Interests",
        hobby1_title: "🏍️ Motorcycling",
        hobby1_desc: "Riding my sport motorcycle across Jordan, enjoying the focus, freedom, and mechanical precision of the road.",
        hobby2_title: "📱 Tech Content Creation",
        hobby2_desc: "Running \"Life with a Software Engineer\", sharing daily coding routines, university life, and tech insights.",
        hobby3_title: "🎮 Competitive Gaming & CTFs",
        hobby3_desc: "Solving cybersecurity CTF challenges, competing in coding marathons, and playing tactical and racing games.",

        contact_title: "Contact Me",
        contact_subtitle: "Interested in software engineering internships or project collaboration? Feel free to get in touch.",
        form_name_label: "Full Name",
        form_name_placeholder: "Your Name",
        form_email_label: "Email Address",
        form_message_label: "Message",
        form_message_placeholder: "Write your message here...",
        form_submit_btn: "Send Message",

        footer_copy: "&copy; 2026 Ramez Anwar Abu Ramadan.",
        footer_top: "Back to Top ↑",

        theme_light: "☀️ Light Mode",
        theme_dark: "🌙 Dark Mode",
        form_success: (name) => `Thank you, ${name}! Your message has been sent successfully.`,
        form_error: "Oops! There was a problem submitting your form.",
        form_network_error: "Oops! There was a network error. Please try again."
    },
    ar: {
        nav_about: "نبذة عني",
        nav_skills: "المهارات",
        nav_projects: "المشاريع",
        nav_hobbies: "الهوايات",
        nav_contact: "تواصل معي",

        hero_greeting: "مرحباً، أنا",
        hero_name: "رامز أنور أبو رمضان",
        hero_title: "طالب هندسة برمجيات",
        hero_bio: "أنا طالب هندسة برمجيات في جامعة العلوم الإسلامية العالمية (WISE) في عمّان، الأردن، ومن المتوقع تخرجي عام 2027. أهتم بتطوير تطبيقات الويب المتجاوبة، وتصميم قواعد البيانات العلائقية، وأمن تطبيقات الويب. طوّرت مهاراتي العملية في حل المشكلات والعمل الجماعي من خلال تدريب 42 Amman والمشاريع الجماعية، وأسعى للحصول على فرصة تدريب في هندسة البرمجيات.",
        btn_work: "استعرض أعمالي",
        btn_contact: "تواصل معي",

        btn_cv: "عرض سيرتي الذاتية ↗",

        proj2_title: "42 Piscine Cybersecurity",

        proj1_title: "Ghurair — مختبرات أمن الويب التفاعلية",

        project_link: "عرض المشروع على GitHub ↗",

        skills_title: "المهارات التقنية",
        what_i_do: "ما الذي أقدمه:",

        skill1_title: "تطوير الواجهات الأمامية (Frontend)",
        skill1_stack: "<strong>التقنيات الأساسية:</strong> HTML5, CSS3, JavaScript, React, Tailwind CSS, Responsive Design",
        skill1_item1: "بناء واجهات مستخدم نظيفة ومتجاوبة تتكيف بسلاسة مع أجهزة سطح المكتب والهواتف المحمولة.",
        skill1_item2: "هيكلة صفحات ويب متوافقة مع معايير الوصول باستخدام HTML الدلالي وتصميم واجهات حديثة باستخدام CSS وFlexbox وGrid.",
        skill1_item3: "بناء واجهات تفاعلية باستخدام JavaScript وتطبيق المهارات الأساسية في React وTailwind CSS.",

        skill2_title: "البرمجة وتطوير الواجهات الخلفية (Backend)",
        skill2_stack: "<strong>التقنيات الأساسية:</strong> C, C++, Java, Python, PHP, SQL",
        skill2_item1: "تطوير منطق الخادم (Server-Side) وربط التطبيقات بقواعد بيانات MySQL العلائقية باستخدام PHP و SQL.",
        skill2_item2: "التدرب على البرمجة منخفضة المستوى بلغتي C وC++ والبرمجة كائنية التوجه بلغتي Java وPython.",
        skill2_item3: "حل التحديات المعقدة في الخوارزميات وهياكل البيانات (Data Structures) ضمن قيود البرمجة التنافسية.",

        skill3_title: "الأدوات وبيئة العمل",
        skill3_stack: "<strong>التقنيات الأساسية:</strong> Linux / Unix Shell, Git & GitHub, VS Code, XAMPP, Jira, MySQL Workbench",
        skill3_item1: "التعامل مع بيئات Linux/Unix، وإدارة صلاحيات الملفات، وكتابة سكربتات Bash لأتمتة مهام العمل.",
        skill3_item2: "إدارة مستودعات الأكواد البرمجية، والفروع (Branches)، والتعاون الجماعي بكفاءة باستخدام Git و GitHub.",
        skill3_item3: "إعداد خوادم التطوير المحلية (XAMPP)، وتصميم مخططات قواعد البيانات في MySQL Workbench، وتنظيم مهام Agile Sprints عبر Jira.",

        skill4_title: "هندسة البرمجيات",
        skill4_stack: "<strong>التقنيات الأساسية:</strong> System Architecture, SRS Documentation, UML / DFD Modeling (Visual Paradigm), Problem Solving",
        skill4_item1: "تحليل متطلبات المشاريع وكتابة وثائق مواصفات متطلبات البرمجيات (SRS) بشكل متكامل.",
        skill4_item2: "تصميم معمارية الأنظمة، ومخططات Use Case، ومخططات Activity، ومخططات تدفق البيانات (DFDs) باستخدام Visual Paradigm.",
        skill4_item3: "تخطيط هيكلية قواعد البيانات الشاملة وتحويل المشكلات الواقعية إلى حلول تقنية منظمة.",

        projects_title: "معرض المشاريع",
        proj2_tag: "42 Cybersecurity • تدريب عملي",
        proj2_desc: "تدريب عملي في الأمن السيبراني يركز على تطوير الويب وبيئات Linux والشبكات وأمن التطبيقات.<br><strong>• Shell & Git:</strong> استخدام سطر الأوامر وكتابة سكربتات Bash وإدارة صلاحيات الملفات والتحكم بالإصدارات.<br><strong>• Web Development:</strong> تطوير الواجهات باستخدام HTML وCSS وJavaScript والتعامل مع DOM.<br><strong>• Cybersecurity:</strong> الشبكات والتشفير وOSINT وتحديات أمن الويب.<br><strong>• Security Practice:</strong> تحديات CTF وتحليل الثغرات ومعالجتها ضمن بيئات تدريب مصرح بها.",

        proj1_tag: "مشروع جماعي • أمن الويب",
        proj1_desc: "منصة تعليمية تفاعلية لشرح ثغرات IDOR وPrototype Pollution وRace Condition من خلال وضعي النظام المصاب والمحمي.<br><strong>دوري:</strong> تطوير الواجهات الأمامية وتصميم تجربة المستخدم والواجهات المتجاوبة وربطها بتفاعلات JavaScript.",

        proj3_tag: "مشروع أكاديمي • تطوير الواجهات",
        proj3_title: "Campus-Connect",
        proj3_desc: "منصة للفعاليات الجامعية تتيح اكتشاف الأنشطة والتسجيل فيها وإدارة معلومات الفعاليات.<br><strong>دوري:</strong> تطوير واجهات أمامية متجاوبة باستخدام HTML وCSS والتعاون البرمجي باستخدام Git وGitHub.",

        hobbies_title: "الهوايات والاهتمامات",
        hobby1_title: "🏍️ قيادة الدراجات النارية",
        hobby1_desc: "قيادة دراجتي النارية الرياضية في أنحاء الأردن، والاستمتاع بالتركيز والحرية والدقة الميكانيكية على الطريق.",
        hobby2_title: "📱 صناعة المحتوى التقني",
        hobby2_desc: "إدارة صفحة \"Life with a Software Engineer\" لمشاركة الروتين البرمجي اليومي، والحياة الجامعية، والأفكار التقنية.",
        hobby3_title: "🎮 الألعاب التنافسية وتحديات الـ CTF",
        hobby3_desc: "حل تحديات الأمن السيبراني (CTF)، والمشاركة في مسابقات البرمجة التنافسية، ولعب الألعاب التكتيكية وألعاب السباقات.",

        contact_title: "تواصل معي",
        contact_subtitle: "هل لديك فرصة تدريب في هندسة البرمجيات أو ترغب في التعاون في مشروع؟ يسعدني تواصلك معي.",
        form_name_label: "الاسم الكامل",
        form_name_placeholder: "أدخل اسمك",
        form_email_label: "البريد الإلكتروني",
        form_message_label: "الرسالة",
        form_message_placeholder: "اكتب رسالتك هنا...",
        form_submit_btn: "إرسال الرسالة",

        footer_copy: "&copy; 2026 رامز أنور أبو رمضان.",
        footer_top: "العودة للأعلى ↑",

        theme_light: "☀️ الوضع النهاري",
        theme_dark: "🌙 الوضع الليلي",
        form_success: (name) => `شكراً لك يا ${name}! تم إرسال رسالتك بنجاح.`,
        form_error: "عذراً! حدثت مشكلة أثناء إرسال الرسالة.",
        form_network_error: "عذراً! حدث خطأ في الاتصال بالشبكة. يرجى المحاولة مرة أخرى."
    }
};

function updateThemeButtonText() {
    const isLightMode = bodyElement.classList.contains('light-theme');
    themeToggleBtn.textContent = isLightMode
        ? translations[currentLang].theme_dark
        : translations[currentLang].theme_light;
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    htmlElement.lang = lang;
    htmlElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    langToggleBtn.textContent = lang === 'ar' ? '🌐 EN' : '🌐 AR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    updateThemeButtonText();
}

themeToggleBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('light-theme');
    updateThemeButtonText();
});

langToggleBtn.addEventListener('click', () => {
    const nextLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(nextLang);
});

skillCards.forEach((card) => {
    card.addEventListener('click', () => {
        card.classList.toggle('active-plan');
    });
});

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        return;
    }

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            formFeedback.textContent = translations[currentLang].form_success(name);
            contactForm.reset();
        } else {
            formFeedback.textContent = translations[currentLang].form_error;
        }
    } catch (error) {
        formFeedback.textContent = translations[currentLang].form_network_error;
    }
});

// Initialize language on page load
setLanguage(currentLang);
