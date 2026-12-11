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
})();
