/* ==========================================================
   FOOTER-CV.JS — interactive web version of Bibek's CV.
   Builds the CV inside <div id="ftCv"> in the footer from the
   data below (same content as Bibek_Kumar_Yadav_CV.pdf), then
   wires up open/close, tabs and the animated skill meters.
   ========================================================== */
(function () {
    'use strict';

    /* footer teaser card (every page) or the full CV (cv.html) */
    var footer = document.getElementById('ftCv');
    var page = document.getElementById('cvPage');
    if (!footer && !page) return;

    var PDF = 'Bibek_Kumar_Yadav_CV.pdf';

    var CV = {
        name: 'Bibek Kumar',
        surname: 'Yadav',
        title: ['Full Stack Developer', 'ASP.NET Core &amp; WordPress'],
        photo: 'images/bibek-cv.webp',
        summary: 'Web developer with <b>3 months of agency experience</b> at Shiva Tatwa Digital, where I designed, built and launched <b>5 live client websites</b>. BSc (Hons) Computer Systems Engineering student skilled in ASP.NET Core, C#, SQL Server and WordPress, deploying on Azure and cPanel.',
        stats: [
            { n: 5, label: 'Live client sites' },
            { n: 10, label: 'Projects built' },
            { n: 3, label: 'Months at agency' }
        ],
        contact: [
            { ic: 'phone', text: '+977 9763244805', href: 'tel:+9779763244805' },
            { ic: 'mail', text: 'bibekydv51@gmail.com', href: 'mailto:bibekydv51@gmail.com' },
            { ic: 'pin', text: 'Koteshwor, Kathmandu, Nepal' },
            { ic: 'web', text: 'bibek-yadav.com.np', href: 'https://bibek-yadav.com.np/' },
            { ic: 'in', text: 'linkedin.com/in/bibek-yadav-060ba03b2', href: 'https://www.linkedin.com/in/bibek-yadav-060ba03b2' },
            { ic: 'gh', text: 'github.com/bibekydv285-source', href: 'https://github.com/bibekydv285-source' }
        ],
        skills: [
            { group: 'Backend', items: [['C#', 2], ['ASP.NET Core', 2], ['EF Core', 2], ['PHP', 2]] },
            { group: 'Frontend', items: [['HTML5', 3], ['CSS3', 3], ['JavaScript', 2], ['Bootstrap', 2]] },
            { group: 'Database', items: [['SQL Server', 2], ['MySQL', 2]] },
            { group: 'CMS', items: [['WordPress', 2]] },
            { group: 'Cloud &amp; Hosting', items: [['Microsoft Azure', 2], ['cPanel &amp; DNS', 2], ['Vercel / Cloudflare', 1]] },
            { group: 'Tools', items: [['Git &amp; GitHub', 2], ['Visual Studio 2026', 2], ['VS Code', 2], ['Python', 1]] }
        ],
        soft: ['Problem Solving', 'Teamwork', 'Client Communication', 'Time Management', 'Adaptability', 'Fast Learner'],
        languages: ['English', 'Nepali', 'Maithili', 'Hindi'],
        job: {
            role: 'Web Developer',
            when: 'Aug 2026 to Present · 3 months',
            where: 'Shiva Tatwa Digital · Budhanilkantha, Kathmandu',
            points: [
                'Designed, developed and launched <b>5 live client websites</b> for yoga schools, a jewellery brand, the agency itself and a founder\'s personal brand.',
                'Built <b>custom WordPress themes</b> from scratch: responsive, mobile-first, with booking forms, product catalogues and WhatsApp chat.',
                'Handled hosting end to end on <b>cPanel</b>: domains, DNS and addon domains, and migrated the agency website from Hostinger with a full redesign.'
            ]
        },
        education: [
            { title: 'BSc (Hons) Computer Systems Engineering (BSc IT)', badge: 'Present', live: true, school: 'ISMT College, Kathmandu · affiliated with University of Sunderland, UK' },
            { title: '+2 Management (Business Studies &amp; Economics)', badge: 'Completed', school: 'Khowpa Secondary School' },
            { title: 'SEE (Secondary Education Examination)', badge: 'Completed', school: 'Nabin English School' }
        ],
        client: [
            { t: 'Shiv Tattva Yog School', url: 'https://shivtattvayogschool.com/', link: 'shivtattvayogschool.com', d: 'Yoga school site with teacher-training, retreat, Reiki and trek course pages, online booking form and payment pages.', tags: ['WordPress', 'Custom Theme', 'Booking Form'] },
            { t: 'Pirelune Jewellery Store', url: 'https://pirelune.com/', link: 'pirelune.com', d: 'Jewellery store with product catalogue, crystal and price filters, search, custom order bag and blog.', tags: ['WordPress', 'Custom Post Type', 'JavaScript'] },
            { t: 'Devraj Pathak Website', url: 'https://devrajpathak.com/', link: 'devrajpathak.com', d: 'Brand hub linking 3 companies: 50+ course catalogue, service listings, video hero and enquiry form.', tags: ['WordPress', 'Custom Theme', 'Video Hero'] },
            { t: 'Shiva Tatwa Digital', url: 'https://shivatatwadigital.com/', link: 'shivatatwadigital.com', d: 'Redesigned from scratch and migrated hosting from Hostinger to cPanel, with domain and DNS setup.', tags: ['WordPress', 'Redesign', 'cPanel Migration'] },
            { t: 'Shiva Tatwa Yogshala', url: 'https://shivatatwayogshala.com.np/', link: 'shivatatwayogshala.com.np', d: 'Himalayan yoga school site; I manage the shared cPanel account hosting all client websites.', tags: ['WordPress', 'cPanel', 'Hosting Management'] }
        ],
        personal: [
            { t: 'Library Inventory Management System', url: 'projects.html', link: 'Live on Azure', d: 'Student and Admin roles, book tracking, issue and return workflow, automatic fines, reservations and real-time admin notifications.', tags: ['ASP.NET Core MVC', 'SQL Server', 'Azure'] },
            { t: 'School Management System', url: 'projects.html', link: 'Live on Azure', d: 'Multi-role system with dashboards for admin, teachers and students, mark entry, automated results and notifications.', tags: ['ASP.NET Core MVC', 'EF Core', 'MySQL'] },
            { t: 'Bibek Car Rental Website', url: 'https://bibek-car-rental.vercel.app/', link: 'bibek-car-rental.vercel.app', d: 'Vehicle listings, booking form, live price calculation, WhatsApp and Gmail integration, dark and light mode, and an admin panel.', tags: ['JavaScript', 'Responsive UI', 'Vercel'] },
            { t: 'Yadav Ji Doodh Dairy Website', url: 'https://yadav-jii-doodhdairy.vercel.app/', link: 'yadav-jii-doodhdairy.vercel.app', d: 'Dairy business website with product catalogue, WhatsApp ordering system, contact form and image gallery.', tags: ['HTML/CSS', 'JavaScript', 'Vercel'] },
            { t: 'Personal Portfolio Website', url: 'https://bibek-yadav.com.np/', link: 'bibek-yadav.com.np', d: 'Portfolio showcasing my skills, projects and achievements, with custom UI/UX, animations and a fully responsive layout, deployed on Cloudflare Pages.', tags: ['Custom UI/UX', 'Animations', 'Cloudflare Pages'] }
        ],
        details: [
            ['Date of birth', '11 January 2008'],
            ['Nationality', 'Nepali'],
            ['Marital status', 'Single'],
            ['Permanent address', 'Chhinamasta Rural Municipality-07, Dhanusha, Nepal'],
            ['Temporary address', 'Koteshwor, Kathmandu, Nepal']
        ]
    };

    /* ---------- tiny SVG icon set ---------- */
    var P = {
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
        web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
        'in': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
        gh: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 2.1 5.6 2.4 5.6 2.4a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4.2 9c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3V21"/>',
        down: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
        eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
        chev: '<path d="m6 9 6 6 6-6"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
        brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
        code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
        id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0M15 9h3M15 13h3"/>',
        cap: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
        ext: '<path d="M7 17 17 7M8 7h9v9"/>',
        star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>'
    };
    function ic(name, size) {
        size = size || 16;
        return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
    }
    var LEVEL = ['', 'Basic', 'Intermediate', 'Advanced'];

    function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''; }

    function card(p, kind) {
        return '<article class="cv-card cv-card--' + kind + '">' +
            '<h5>' + p.t + '</h5>' +
            '<a class="cv-card-link" href="' + p.url + '"' + ext(p.url) + '>' + p.link + ' <span aria-hidden="true">&#8599;</span></a>' +
            '<p>' + p.d + '</p>' +
            '<ul class="cv-tags">' + p.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
            '</article>';
    }

    /* ---------- build the markup ---------- */
    var tabs = [
        { id: 'profile', label: 'Profile', icon: 'user' },
        { id: 'skills', label: 'Skills', icon: 'bolt' },
        { id: 'client', label: 'Client work', icon: 'brief' },
        { id: 'projects', label: 'Projects', icon: 'code' },
        { id: 'personal', label: 'Personal', icon: 'id' }
    ];

    var panels = {
        profile:
            '<p class="cv-summary">' + CV.summary + '</p>' +
            '<h4 class="cv-h">' + ic('star') + ' Experience</h4>' +
            '<div class="cv-job">' +
                '<div class="cv-job-top"><strong>' + CV.job.role + '</strong><span class="cv-pill">' + CV.job.when + '</span></div>' +
                '<span class="cv-job-where">' + CV.job.where + '</span>' +
                '<ul>' + CV.job.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
            '</div>' +
            '<h4 class="cv-h">' + ic('cap') + ' Education</h4>' +
            '<ol class="cv-edu">' + CV.education.map(function (e) {
                return '<li><strong>' + e.title + ' <span class="cv-badge' + (e.live ? ' cv-badge--live' : '') + '">' + e.badge + '</span></strong><span>' + e.school + '</span></li>';
            }).join('') + '</ol>',
        skills:
            '<div class="cv-skill-grid">' + CV.skills.map(function (g) {
                return '<div class="cv-skill-group"><h5>' + g.group + '</h5><ul>' + g.items.map(function (s) {
                    return '<li class="cv-skill cv-skill--l' + s[1] + '"><span class="cv-skill-name">' + s[0] + '</span>' +
                        '<span class="cv-skill-lvl">' + LEVEL[s[1]] + '</span>' +
                        '<span class="cv-meter" role="img" aria-label="' + LEVEL[s[1]] + ' level"><i style="--w:' + (s[1] / 3 * 100).toFixed(0) + '%"></i></span></li>';
                }).join('') + '</ul></div>';
            }).join('') + '</div>',
        client:
            '<p class="cv-kicker">Client projects · Shiva Tatwa Digital</p>' +
            '<div class="cv-cards">' + CV.client.map(function (p) { return card(p, 'gold'); }).join('') + '</div>',
        projects:
            '<p class="cv-kicker cv-kicker--blue">Personal projects</p>' +
            '<div class="cv-cards">' + CV.personal.map(function (p) { return card(p, 'blue'); }).join('') + '</div>',
        personal:
            '<dl class="cv-details">' + CV.details.map(function (d) {
                return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>';
            }).join('') + '</dl>'
    };

    var teaserHTML =
        /* collapsed teaser bar */
        '<div class="cv-bar">' +
            '<img class="cv-bar-pic" src="' + CV.photo + '" alt="Bibek Kumar Yadav" width="64" height="64" loading="lazy" decoding="async" />' +
            '<div class="cv-bar-text">' +
                '<span class="cv-eyebrow">' + ic('id', 14) + ' Interactive CV</span>' +
                '<h3>' + CV.name + ' <span>' + CV.surname + '</span></h3>' +
                '<p>' + CV.title.join(' <i aria-hidden="true">|</i> ') + '</p>' +
            '</div>' +
            '<ul class="cv-stats">' + CV.stats.map(function (s) {
                return '<li><b data-to="' + s.n + '">' + s.n + '</b><span>' + s.label + '</span></li>';
            }).join('') + '</ul>' +
            '<div class="cv-bar-actions">' +
                '<a class="cv-btn cv-btn--primary" href="cv.html" target="_blank" rel="noopener" aria-label="View my CV (opens in a new tab)">View my CV ' + ic('ext') + '</a>' +
                '<a class="cv-btn cv-btn--ghost" href="' + PDF + '" download="' + PDF + '">' + ic('down') + ' PDF</a>' +
            '</div>' +
        '</div>';

    var sheetHTML =
        '<div class="cv-sheet">' +
                '<aside class="cv-side">' +
                    '<div class="cv-photo"><img src="' + CV.photo + '" alt="Bibek Kumar Yadav (Bibek Yadav)" width="140" height="140" loading="lazy" decoding="async" /></div>' +
                    '<h4 class="cv-side-h">Contact</h4>' +
                    '<ul class="cv-contact">' + CV.contact.map(function (c) {
                        var inner = '<span class="cv-ci">' + ic(c.ic, 14) + '</span><span>' + c.text + '</span>';
                        return '<li>' + (c.href ? '<a href="' + c.href + '"' + ext(c.href) + '>' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
                    }).join('') + '</ul>' +
                    '<h4 class="cv-side-h">Soft skills</h4>' +
                    '<ul class="cv-chips">' + CV.soft.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
                    '<h4 class="cv-side-h">Languages</h4>' +
                    '<ul class="cv-chips">' + CV.languages.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
                    '<div class="cv-side-actions">' +
                        '<a class="cv-btn cv-btn--gold" href="' + PDF + '" target="_blank" rel="noopener">' + ic('eye') + ' Open PDF</a>' +
                        '<a class="cv-btn cv-btn--line" href="' + PDF + '" download="' + PDF + '">' + ic('down') + ' Download</a>' +
                    '</div>' +
                '</aside>' +
                '<div class="cv-main">' +
                    '<header class="cv-head">' +
                        '<h1>' + CV.name + ' <span>' + CV.surname + '</span></h1>' +
                        '<p>' + CV.title.join(' <i aria-hidden="true">|</i> ') + '</p>' +
                    '</header>' +
                    '<div class="cv-tabs" role="tablist" aria-label="CV sections">' + tabs.map(function (t, i) {
                        return '<button type="button" role="tab" id="cvTab-' + t.id + '" aria-controls="cvPanel-' + t.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + ic(t.icon, 15) + '<span>' + t.label + '</span></button>';
                    }).join('') + '<span class="cv-tab-ink" aria-hidden="true"></span></div>' +
                    tabs.map(function (t, i) {
                        return '<section class="cv-panel" role="tabpanel" id="cvPanel-' + t.id + '" aria-labelledby="cvTab-' + t.id + '"' + (i === 0 ? '' : ' hidden') + '>' + panels[t.id] + '</section>';
                    }).join('') +
                '</div>' +
            '</div>';

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- footer: count the teaser stats up once visible ---------- */
    if (footer) {
        footer.innerHTML = teaserHTML;
        var nums = footer.querySelectorAll('.cv-stats b');
        if (!reduce && 'IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (!en.isIntersecting) return;
                    io.unobserve(en.target);
                    var el = en.target, to = +el.dataset.to, t0 = null;
                    el.textContent = '0';
                    (function step(t) {
                        if (!t0) t0 = t;
                        var p = Math.min((t - t0) / 1100, 1);
                        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
                        if (p < 1) requestAnimationFrame(step);
                    })(performance.now());
                });
            }, { threshold: 0.7 });
            [].forEach.call(nums, function (n) { io.observe(n); });
        }
    }

    /* ---------- cv.html: full CV with tabs ---------- */
    if (!page) return;
    page.innerHTML = sheetHTML;

    var tabBtns = [].slice.call(page.querySelectorAll('[role="tab"]'));
    var ink = page.querySelector('.cv-tab-ink');

    function moveInk() {
        var on = page.querySelector('[role="tab"][aria-selected="true"]');
        if (!on || !ink) return;
        ink.style.width = on.offsetWidth + 'px';
        ink.style.transform = 'translateX(' + on.offsetLeft + 'px)';
        /* keep the chosen tab visible when the tab strip scrolls (phones) */
        var strip = on.parentNode;
        if (on.offsetLeft < strip.scrollLeft) strip.scrollLeft = on.offsetLeft - 8;
        else if (on.offsetLeft + on.offsetWidth > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = on.offsetLeft + on.offsetWidth - strip.clientWidth + 8;
    }

    function fillMeters() {
        var panel = page.querySelector('#cvPanel-skills');
        if (panel && !panel.hidden) requestAnimationFrame(function () { panel.classList.add('is-filled'); });
    }

    function select(btn, focus) {
        tabBtns.forEach(function (b) {
            var on = b === btn;
            b.setAttribute('aria-selected', String(on));
            b.tabIndex = on ? 0 : -1;
            document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) btn.focus();
        moveInk();
        fillMeters();
        if (history.replaceState) history.replaceState(null, '', '#' + btn.id.replace('cvTab-', ''));
    }

    tabBtns.forEach(function (b, i) {
        b.addEventListener('click', function () { select(b, false); });
        b.addEventListener('keydown', function (e) {
            var n = null;
            if (e.key === 'ArrowRight') n = (i + 1) % tabBtns.length;
            else if (e.key === 'ArrowLeft') n = (i - 1 + tabBtns.length) % tabBtns.length;
            else if (e.key === 'Home') n = 0;
            else if (e.key === 'End') n = tabBtns.length - 1;
            if (n !== null) { e.preventDefault(); select(tabBtns[n], true); }
        });
    });

    /* open the tab named in the address, e.g. cv.html#projects */
    function fromHash() {
        var t = document.getElementById('cvTab-' + location.hash.slice(1));
        if (t) select(t, false); else moveInk();
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);

    window.addEventListener('resize', moveInk);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);

    var printBtn = document.getElementById('cvPrint');
    if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
})();
