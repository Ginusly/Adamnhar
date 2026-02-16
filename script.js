document.addEventListener('DOMContentLoaded', () => {
    // GSAP Registration
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // toast() - Notification System
    window.toast = (message, icon = 'fas fa-info-circle') => {
        const container = document.getElementById('notification-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <i class="${icon}"></i>
            <div class="toast-content">${message}</div>
        `;
        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('active');
        });

        setTimeout(() => {
            toast.classList.remove('active');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    };

    // Preloader Interaction
    const loader = document.getElementById('loader');
    const loaderBar = document.querySelector('.loader-bar');

    if (loader) {
        const loadTl = gsap.timeline({
            onComplete: () => {
                gsap.to(loader, {
                    y: '-100%',
                    duration: 1,
                    ease: "power4.inOut",
                    onComplete: () => {
                        loader.style.display = 'none';
                        // Entry Animations
                        gsap.from('.hero-name .char', {
                            opacity: 0,
                            y: 100,
                            stagger: 0.05,
                            duration: 1,
                            ease: "power4.out"
                        });
                        toast('Systems Initialized', 'fas fa-check-circle');
                    }
                });
            }
        });

        loadTl.to(loaderBar, {
            x: '0%',
            duration: 2.5,
            ease: "power2.inOut"
        });
    }


    // Card Glow Effect
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Text Splitting Utility
    const splitText = (selector) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const text = el.textContent.trim();
            const chars = text.split("");
            el.innerHTML = "";
            chars.forEach(char => {
                const span = document.createElement("span");
                span.classList.add("char");
                span.textContent = char === " " ? "\u00A0" : char;
                el.appendChild(span);
            });
        });
    };

    // Split targeted headers
    splitText('.hero-name, .services-title, .contact-cta');

    // Custom Cursor Logic - optimized with quickTo
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    const xDotTo = gsap.quickTo(cursorDot, "x", { duration: 0.1, ease: "power3" }),
        yDotTo = gsap.quickTo(cursorDot, "y", { duration: 0.1, ease: "power3" }),
        xOutTo = gsap.quickTo(cursorOutline, "x", { duration: 0.5, ease: "power3" }),
        yOutTo = gsap.quickTo(cursorOutline, "y", { duration: 0.5, ease: "power3" });

    // Touch Detection
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
            xDotTo(e.clientX);
            yDotTo(e.clientY);
            xOutTo(e.clientX);
            yOutTo(e.clientY);
        });

        // Cursor Hover Effects
        const links = document.querySelectorAll('a, .btn-outline, li span, .services-title');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(cursorOutline, {
                    width: 80,
                    height: 80,
                    backgroundColor: 'rgba(255, 77, 0, 0.15)',
                    borderColor: 'transparent',
                    duration: 0.3
                });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(cursorOutline, {
                    width: 40,
                    height: 40,
                    backgroundColor: 'transparent',
                    borderColor: 'rgba(255, 77, 0, 0.5)',
                    duration: 0.3
                });
            });
        });
    } else {
        // Cleanup cursor elements for touch devices
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // Floating Hero Elements - using a dedicated timeline to avoid conflicts
    const heroTl = gsap.timeline({ repeat: -1, yoyo: true });
    heroTl.to('.hero-name', {
        y: -30,
        duration: 4,
        ease: 'sine.inOut'
    });

    // Procedural Parallax Particles - optimized with single ScrollTrigger
    const container = document.querySelector('.hero-image-container');
    const dotsArray = [];
    if (container) {
        for (let i = 0; i < 40; i++) {
            const dot = document.createElement('div');
            dot.className = 'parallax-dot';
            const size = Math.random() * 3 + 1;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            dot.style.left = `${Math.random() * 100}%`;
            dot.style.top = `${Math.random() * 100}%`;
            dot.style.opacity = Math.random() * 0.4;
            container.appendChild(dot);
            dotsArray.push({ el: dot, depth: Math.random() * 200 });
        }

        gsap.to(dotsArray.map(d => d.el), {
            y: (i) => dotsArray[i].depth,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // Magnetic Logic for Logo and Buttons
    const magnets = document.querySelectorAll('.header-logo, .mobile-menu-toggle, .contact-email');
    if (!isTouchDevice) {
        magnets.forEach(magnet => {
            magnet.addEventListener('mousemove', (e) => {
                const bounds = magnet.getBoundingClientRect();
                const x = e.clientX - bounds.left - bounds.width / 2;
                const y = e.clientY - bounds.top - bounds.height / 2;

                gsap.to(magnet, {
                    x: x * 0.5,
                    y: y * 0.5,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            magnet.addEventListener('mouseleave', () => {
                gsap.to(magnet, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.3)'
                });
            });
        });
    }

    // GSAP Animations - Hero Section Entrance
    const entranceTl = gsap.timeline();
    entranceTl.from('.hero-name .char', {
        y: 100,
        opacity: 0,
        rotate: 10,
        duration: 1.2,
        stagger: 0.03,
        ease: 'expo.out'
    }).from('.hero-role span', {
        x: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    }, "-=0.8");

    // Reveal Animations using ScrollTrigger
    gsap.utils.toArray('.section').forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 1.5,
            ease: 'power3.out'
        });
    });

    // Animate split titles on scroll
    gsap.utils.toArray('.services-title, .contact-cta').forEach(title => {
        gsap.from(title.querySelectorAll('.char'), {
            scrollTrigger: {
                trigger: title,
                start: 'top 90%'
            },
            y: 40,
            rotateX: -90,
            opacity: 0,
            stagger: 0.02,
            duration: 1,
            ease: 'power4.out'
        });
    });

    // Smooth scroll for nav links with enhanced duration
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                gsap.to(window, {
                    duration: 2,
                    scrollTo: {
                        y: target,
                        autoKill: true
                    },
                    ease: 'expo.inOut'
                });
            }
        });
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const menuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    if (menuToggle && menuOverlay) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            menuOverlay.classList.toggle('active');
            document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : 'auto';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = 'auto';

                const targetId = link.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: target,
                        ease: 'power3.inOut'
                    });
                }
            });
        });
    }

    // Native Translation Dictionary
    const translations = {
        en: {
            logo_text: "© Adam Nhar",
            menu_toggle_aria: "Toggle Menu",
            nav_home: "Home",
            nav_services: "Services",
            nav_contact: "Contact",
            hero_name: "Adam Nhar",
            hero_role_android: "// Android Developer",
            hero_role_web: "Web Developer",
            scroll_explore: "Scroll to explore",
            intro_label: "// Intro",
            intro_main: "I'm a versatile <span class='highlight'>developer</span> who partners with <span class='highlight'>clients</span> to turn ideas into <span class='highlight'>real products.</span> I focus on clear code, sharp decisions, and fast execution.",
            intro_sub: "Bringing your vision to life quickly and efficiently—whether it's Android apps, websites, or complex systems—I've got it covered, delivering smooth and effective solutions from start to finish.",
            services_label: "// Expert Services",
            services_title: "Specialized Development",
            service_1_title: "Android Native",
            service_1_desc: "High-performance applications built with Kotlin and Java for the ultimate user experience.",
            service_2_title: "Web Ecosystem",
            service_2_desc: "Modern, SEO-optimized web applications utilizing React, Next.js, and advanced performance techniques.",
            service_3_title: "Backend & Cloud",
            service_3_desc: "Scalable server architecture, robust APIs, and seamless integration with Firebase or AWS cloud services.",
            contact_label: "// Contact",
            contact_cta: "Got a project? <br>Let's talk.",
            footer_text: "© 2026 Adam Nhar. Designed for the Future.",
            copy_email: "Copy Email",
            stat_exp: "Years Experience",
            stat_projects: "Projects Completed",
            stat_clients: "Happy Clients",
            form_send: "Send Message"
        },
        ar: {
            logo_text: "© آدم نهار",
            menu_toggle_aria: "تبديل القائمة",
            nav_home: "الرئيسية",
            nav_services: "خدماتي",
            nav_contact: "تواصل معي",
            hero_name: "آدم نهار",
            hero_role_android: "// مطور أندرويد",
            hero_role_web: "مطور ويب",
            scroll_explore: "مرر للاستكشاف",
            intro_label: "// مقدمة",
            intro_main: "أنا <span class='highlight'>مطور</span> متعدد المواهب أعمل مع <span class='highlight'>العملاء</span> لتحويل الأفكار إلى <span class='highlight'>منتجات حقيقية.</span> أركز على الكود النظيف، القرارات الصائبة، والتنفيذ السريع.",
            intro_sub: "أقوم بتحويل رؤيتك إلى واقع بسرعة وكفاءة—سواء كانت تطبيقات أندرويد، مواقع ويب، أو أنظمة معقدة—لقد قمت بتغطيتها بالكامل، مقدمًا حلولاً سلسة وفعالة من البداية إلى النهاية.",
            services_label: "// خدمات خبيرة",
            services_title: "تطوير متخصص",
            service_1_title: "أندرويد أصلي (Native)",
            service_1_desc: "تطبيقات عالية الأداء مبنية بلغتي Kotlin و Java لأفضل تجربة مستخدم.",
            service_2_title: "بيئة الويب",
            service_2_desc: "تطبيقات ويب حديثة محسنة لمحركات البحث باستخدام React و Next.js وتقنيات الأداء المتقدمة.",
            service_3_title: "الخلفية والسحابة",
            service_3_desc: "بنية خادم قابلة للتوسع، واجهات برمجة تطبيقات قوية، وتكامل سلس مع خدمات Firebase أو AWS السحابية.",
            contact_label: "// تواصل",
            contact_cta: "لديك مشروع؟ <br>فلنتحدث.",
            footer_text: "© 2026 آدم نهار. صُمم للمستقبل.",
            copy_email: "نسخ البريد الإلكتروني",
            stat_exp: "سنوات خبرة",
            stat_projects: "مشاريع مكتملة",
            stat_clients: "عملاء سعداء",
            form_send: "إرسال الرسالة"
        },
        fr: {
            logo_text: "© Adam Nhar",
            menu_toggle_aria: "Basculer le menu",
            nav_home: "Accueil",
            nav_services: "Services",
            nav_contact: "Contact",
            hero_name: "Adam Nhar",
            hero_role_android: "// Développeur Android",
            hero_role_web: "Développeur Web",
            scroll_explore: "Défiler pour explorer",
            intro_label: "// Intro",
            intro_main: "Je suis un <span class='highlight'>développeur</span> polyvalent qui s'associe aux <span class='highlight'>clients</span> pour transformer les idées en <span class='highlight'>produits réels.</span> Je me concentre sur un code clair et une exécution rapide.",
            intro_sub: "Donner vie à votre vision rapidement — qu'il s'agisse d'applications Android, de sites Web ou de systèmes complexes — j'ai tout ce qu'il faut pour livrer des solutions fluides.",
            services_label: "// Services Expert",
            services_title: "Développement Spécialisé",
            service_1_title: "Android Natif",
            service_1_desc: "Applications haute performance avec Kotlin et Java pour une expérience utilisateur ultime.",
            service_2_title: "Écosystème Web",
            service_2_desc: "Applications web modernes utilisant React, Next.js et des techniques de performance avancées.",
            service_3_title: "Backend & Cloud",
            service_3_desc: "Architecture serveur évolutive, APIs robustes et intégration transparente avec Firebase ou AWS.",
            contact_label: "// Contact",
            contact_cta: "Un projet ? <br>Parlons-en.",
            footer_text: "© 2026 Adam Nhar. Conçu pour le futur.",
            copy_email: "Copier l'e-mail",
            stat_exp: "Années d'expérience",
            stat_projects: "Projets terminés",
            stat_clients: "Clients satisfaits",
            form_send: "Envoyer le Message"
        },
        es: {
            logo_text: "© Adam Nhar",
            menu_toggle_aria: "Alternar menú",
            nav_home: "Inicio",
            nav_services: "Servicios",
            nav_contact: "Contacto",
            hero_name: "Adam Nhar",
            hero_role_android: "// Desarrollador Android",
            hero_role_web: "Desarrollador Web",
            scroll_explore: "Desliza para explorar",
            intro_label: "// Intro",
            intro_main: "Soy un <span class='highlight'>desarrollador</span> versátil que se asocia con <span class='highlight'>clientes</span> para convertir ideas en <span class='highlight'>productos reales.</span> Me enfoco en código limpio y ejecución rápida.",
            intro_sub: "Haciendo realidad tu visión rápidamente, ya sean aplicaciones Android, sitios web o sistemas complejos, ofrezco soluciones fluidas y efectivas de principio a fin.",
            services_label: "// Servicios Expertos",
            services_title: "Desarrollo Especializado",
            service_1_title: "Android Nativo",
            service_1_desc: "Aplicaciones de alto rendimiento con Kotlin y Java para la mejor experiencia de usuario.",
            service_2_title: "Ecosistema Web",
            service_2_desc: "Aplicaciones web modernas con React, Next.js y técnicas avanzadas de rendimiento.",
            service_3_title: "Backend y Cloud",
            service_3_desc: "Arquitectura escalable, APIs robustas e integración perfecta con Firebase o AWS.",
            contact_label: "// Contacto",
            contact_cta: "¿Tienes un proyecto? <br>Hablemos.",
            footer_text: "© 2026 Adam Nhar. Diseñado para el futuro.",
            copy_email: "Copiar correo",
            stat_exp: "Años de experiencia",
            stat_projects: "Proyectos completados",
            stat_clients: "Clientes felices",
            form_send: "Enviar Mensaje"
        },
        de: {
            logo_text: "© Adam Nhar",
            menu_toggle_aria: "Menü umschalten",
            nav_home: "Startseite",
            nav_services: "Leistungen",
            nav_contact: "Kontakt",
            hero_name: "Adam Nhar",
            hero_role_android: "// Android-Entwickler",
            hero_role_web: "Web-Entwickler",
            scroll_explore: "Scrollen zum Entdecken",
            intro_label: "// Intro",
            intro_main: "Ich bin ein vielseitiger <span class='highlight'>Entwickler</span>, der mit <span class='highlight'>Kunden</span> zusammenarbeitet, um Ideen in <span class='highlight'>echte Produkte</span> zu verwandeln.",
            intro_sub: "Ich erwecke Ihre Vision schnell zum Leben — ob Android-Apps, Websites oder komplexe Systeme — ich biete reibungslose und effektive Lösungen von Anfang bis Ende.",
            services_label: "// Experten-Services",
            services_title: "Spezialisierte Entwicklung",
            service_1_title: "Android Nativ",
            service_1_desc: "Hochleistungs-Apps mit Kotlin und Java für das ultimative Nutzererlebnis.",
            service_2_title: "Web-Ökosystem",
            service_2_desc: "Moderne Web-Apps mit React, Next.js und fortschrittlichen Performance-Techniken.",
            service_3_title: "Backend & Cloud",
            service_3_desc: "Skalierbare Architektur, robuste APIs und nahtlose Integration mit Firebase oder AWS.",
            contact_label: "// Kontakt",
            contact_cta: "Projekt geplant? <br>Lass uns reden.",
            footer_text: "© 2026 Adam Nhar. Entworfen für die Zukunft.",
            copy_email: "E-Mail kopieren",
            stat_exp: "Jahre Erfahrung",
            stat_projects: "Abgeschlossene Projekte",
            stat_clients: "Zufriedene Kunden",
            form_send: "Nachricht senden"
        },
        ja: {
            logo_text: "© Adam Nhar",
            menu_toggle_aria: "メニューを切り替え",
            nav_home: "ホーム",
            nav_services: "サービス",
            nav_contact: "お問い合わせ",
            hero_name: "Adam Nhar",
            hero_role_android: "// Android開発者",
            hero_role_web: "Web開発者",
            scroll_explore: "スクロールして探索",
            intro_label: "// 自己紹介",
            intro_main: "私は、アイデアを<span class='highlight'>実際の製品</span>に変えるために<span class='highlight'>クライアント</span>と提携する、多才な<span class='highlight'>開発者</span>です。明確なコードと迅速な実行に焦点を当てています。",
            intro_sub: "Androidアプリ、ウェブサイト、複雑なシステムなど、最初から最後までスムーズで効果的なソリューションを提供し、お客様のビジョンを迅速に実現します。",
            services_label: "// 専門サービス",
            services_title: "専門的な開発",
            service_1_title: "Androidネイティブ",
            service_1_desc: "究極のユーザー体験のためにKotlinとJavaで構築された高性能アプリケーション。",
            service_2_title: "Webエコシステム",
            service_2_desc: "React、Next.js、および高度なパフォーマンス技術を活用した最新のSEO最適化Webアプリケーション。",
            service_3_title: "バックエンドとクラウド",
            service_3_desc: "拡張可能なサーバーアーキテクチャ、堅牢なAPI、FirebaseまたはAWSクラウドサービスとのシームレスな統合。",
            contact_label: "// お問い合わせ",
            contact_cta: "プロジェクトがありますか？ <br>お話ししましょう。",
            footer_text: "© 2026 Adam Nhar. 未来のためにデザインされました。",
            copy_email: "メールをコピー",
            stat_exp: "経験年数",
            stat_projects: "完了したプロジェクト",
            stat_clients: "満足した顧客",
            form_send: "メッセージを送信"
        },
    };

    function translateUI(lang) {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = translations[lang][key];
            if (translation) {
                // Handle text content (not for inputs)
                if (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
                    el.innerHTML = translation;
                }
                // Handle placeholders
                if (el.hasAttribute('placeholder')) {
                    el.setAttribute('placeholder', translation);
                }
                // Handle ARIA labels
                if (el.hasAttribute('aria-label')) {
                    el.setAttribute('aria-label', translation);
                }
            }
        });
    }

    function setLanguage(lang) {
        localStorage.setItem('preferredLang', lang);
        document.documentElement.setAttribute('lang', lang);
        document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        const elements = document.querySelectorAll('[data-i18n]');

        gsap.to(elements, {
            opacity: 0,
            y: -10,
            duration: 0.3,
            onComplete: () => {
                translateUI(lang);
                gsap.to(elements, {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.02,
                    ease: "back.out(1.7)"
                });
            }
        });
    }

    const langOptions = document.querySelectorAll('.lang-option');
    const langLabel = document.querySelector('.lang-label');

    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const langCode = option.getAttribute('data-lang');
            if (langLabel) langLabel.textContent = langCode.toUpperCase();
            setLanguage(langCode);
        });
    });

    const savedLang = localStorage.getItem('preferredLang') || 'en';
    if (savedLang !== 'en') {
        if (langLabel) langLabel.textContent = savedLang.toUpperCase();
        document.documentElement.setAttribute('lang', savedLang);
        document.body.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
        translateUI(savedLang);
    }

    // Custom Context Menu Logic
    const contextMenu = document.getElementById('custom-context-menu');

    window.addEventListener('contextmenu', (e) => {
        e.preventDefault();

        const { clientX: x, clientY: y } = e;

        // Position and show menu
        contextMenu.style.display = 'block';

        // Ensure menu stays within search boundaries (optional but good)
        const menuWidth = 200;
        const menuHeight = contextMenu.offsetHeight;
        let finalX = x;
        let finalY = y;

        if (x + menuWidth > window.innerWidth) finalX = x - menuWidth;
        if (y + menuHeight > window.innerHeight) finalY = y - menuHeight;

        contextMenu.style.left = `${finalX}px`;
        contextMenu.style.top = `${finalY}px`;

        // Animate entrance
        gsap.fromTo(contextMenu,
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.7)" }
        );
    });

    window.addEventListener('click', () => {
        if (contextMenu.style.display === 'block') {
            gsap.to(contextMenu, {
                opacity: 0,
                scale: 0.8,
                duration: 0.2,
                onComplete: () => {
                    contextMenu.style.display = 'none';
                }
            });
        }
    });

    // Context Menu Actions
    const menuItems = document.querySelectorAll('.context-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const action = item.getAttribute('data-action');

            if (action === 'copy-email') {
                const email = 'adamnhar2011@gmail.com';
                navigator.clipboard.writeText(email).then(() => {
                    // Quick visual feedback on copy
                    const originalText = item.innerHTML;
                    item.innerHTML = '<i class="fas fa-check"></i> <span>Copied!</span>';
                    setTimeout(() => {
                        item.innerHTML = originalText;
                    }, 1500);
                });
            } else if (['home', 'services', 'contact'].includes(action)) {
                const targetId = action === 'home' ? '#hero' : `#${action}`;
                const target = document.querySelector(targetId);
                if (target) {
                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: target,
                        ease: 'power3.inOut'
                    });
                }
            }
        });
    });


    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 90%',
            onEnter: () => {
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 2.5,
                    ease: "power2.out",
                    onUpdate: () => {
                        stat.textContent = Math.ceil(obj.val) + (target > 5 ? '+' : '');
                    }
                });
            }
        });
    });

    // Magnetic Skills Effect
    const skills = document.querySelectorAll('.skill-item');
    skills.forEach(skill => {
        skill.addEventListener('mousemove', (e) => {
            const rect = skill.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(skill, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        skill.addEventListener('mouseleave', () => {
            gsap.to(skill, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalHTML = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                toast('Message Received', 'fas fa-paper-plane');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Sent!</span>';
                submitBtn.style.background = '#00c853';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

});
