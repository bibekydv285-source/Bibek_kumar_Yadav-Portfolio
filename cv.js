/* CV.JS — fit the A4 pages to the screen, plus copy link / share / print. */
(function () {
    'use strict';

    var PAGE_W = 794;
    var stage = document.getElementById('docStage');
    var toast = document.getElementById('docToast');
    var link = 'https://bibek-yadav.com.np/cv';

    /* shrink the pages on narrow screens, like a document viewer */
    function fit() {
        var avail = stage.clientWidth - 16;
        var s = Math.min(1, avail / PAGE_W);
        document.documentElement.style.setProperty('--fit', s.toFixed(4));
    }
    fit();
    window.addEventListener('resize', fit);

    var timer;
    function say(msg) {
        toast.textContent = msg;
        toast.classList.add('is-on');
        clearTimeout(timer);
        timer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
    }

    document.getElementById('docCopy').addEventListener('click', function () {
        function done() { say('Link copied: ' + link); }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(link).then(done, fallback);
        } else {
            fallback();
        }
        function fallback() {
            var t = document.createElement('textarea');
            t.value = link;
            t.setAttribute('readonly', '');
            t.style.position = 'fixed';
            t.style.opacity = '0';
            document.body.appendChild(t);
            t.select();
            try { document.execCommand('copy'); done(); } catch (e) { say(link); }
            document.body.removeChild(t);
        }
    });

    var share = document.getElementById('docShare');
    if (navigator.share) {
        share.hidden = false;
        share.addEventListener('click', function () {
            navigator.share({ title: 'Bibek Kumar Yadav CV', text: 'CV of Bibek Kumar Yadav, Full Stack Developer', url: link })
                .catch(function () { /* user closed the share sheet */ });
        });
    }

    document.getElementById('docPrint').addEventListener('click', function () { window.print(); });

    /* ---------- Download: build the CV file from the pages on screen ----------
       Each A4 page is drawn to a canvas (html2canvas) and placed on an A4
       page of a new document (jsPDF). Links on the page stay clickable. */
    var LIBS = [
        'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
    ];
    var libsReady = null;

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = function () { reject(new Error('Could not load ' + src)); };
            document.head.appendChild(s);
        });
    }

    function loadLibs() {
        if (!libsReady) {
            libsReady = Promise.all(LIBS.map(loadScript)).catch(function (e) { libsReady = null; throw e; });
        }
        return libsReady;
    }

    var dl = document.getElementById('docDownload');
    var dlText = dl.querySelector('.doc-btn-text');
    var busy = false;

    dl.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        dl.disabled = true;
        dlText.textContent = 'Preparing…';
        say('Preparing your CV…');

        var pages = [].slice.call(document.querySelectorAll('.cv-page'));
        var A4W = 210, A4H = 297;

        loadLibs()
            .then(function () { return document.fonts ? document.fonts.ready : null; })
            .then(function () {
                var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
                pdf.setProperties({
                    title: 'Bibek Kumar Yadav CV',
                    author: 'Bibek Kumar Yadav',
                    subject: 'CV: Full Stack Developer (ASP.NET Core & WordPress)',
                    keywords: 'Bibek Kumar Yadav, Bibek Yadav, CV, ISMT College, Web Developer'
                });

                var chain = Promise.resolve();
                pages.forEach(function (page, i) {
                    chain = chain.then(function () {
                        return window.html2canvas(page, {
                            scale: 2.5,
                            useCORS: true,
                            backgroundColor: '#ffffff',
                            logging: false,
                            windowWidth: 1000,
                            scrollX: 0,
                            scrollY: 0,
                            /* in the copy that gets drawn: full A4 size (even if the screen
                               shrank it) and pages at the top-left so nothing is cut off */
                            onclone: function (doc) {
                                doc.documentElement.style.setProperty('--fit', '1');
                                var st = doc.getElementById('docStage');
                                st.style.alignItems = 'flex-start';
                                st.style.padding = '0';
                                var bar = doc.querySelector('.doc-bar');
                                if (bar) bar.style.display = 'none';
                                /* only this page in the copy, so it sits at the top-left */
                                [].forEach.call(doc.querySelectorAll('.cv-page'), function (pg, j) {
                                    if (j !== i) pg.style.display = 'none';
                                });
                            }
                        }).then(function (canvas) {
                            if (i > 0) pdf.addPage('a4', 'portrait');
                            pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, A4W, A4H, undefined, 'FAST');

                            /* keep links clickable in the file */
                            var box = page.getBoundingClientRect();
                            var k = A4W / box.width;
                            [].forEach.call(page.querySelectorAll('a[href]'), function (a) {
                                var r = a.getBoundingClientRect();
                                if (!r.width) return;
                                pdf.link((r.left - box.left) * k, (r.top - box.top) * k, r.width * k, r.height * k, { url: a.href });
                            });
                        });
                    });
                });

                return chain.then(function () {
                    pdf.save('Bibek_Kumar_Yadav_CV.pdf');
                    say('CV downloaded');
                });
            })
            .catch(function () {
                say('Download failed. Use Print and choose "Save as PDF".');
            })
            .then(function () {
                busy = false;
                dl.disabled = false;
                dlText.textContent = 'Download CV';
            });
    });
})();
