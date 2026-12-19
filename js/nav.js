// 子页面左上角的下拉菜单
// 电脑端（有鼠标）：鼠标移上去自动展开，移开后稍等一下收起；点击也可以
// 手机端：点三条杠开关；点外面或按 Esc 关闭
(function () {
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

    // 让 iOS Safari 在手指按下时应用 :active 样式（菜单项变青色）
    document.addEventListener('touchstart', function () {}, { passive: true });

    document.querySelectorAll('.site-menu').forEach(function (menu) {
        var btn = menu.querySelector('.menu-toggle');
        var closeTimer = null;

        function setOpen(open) {
            menu.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }

        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = menu.classList.contains('open');
            // 鼠标悬停已经打开时，点一下不要把它关掉（键盘回车 e.detail === 0 仍然可以开关）
            if (canHover.matches && isOpen && e.detail !== 0) return;
            setOpen(!isOpen);
        });

        menu.addEventListener('mouseenter', function () {
            if (!canHover.matches) return;
            clearTimeout(closeTimer);
            setOpen(true);
        });

        menu.addEventListener('mouseleave', function () {
            if (!canHover.matches) return;
            clearTimeout(closeTimer);
            closeTimer = setTimeout(function () { setOpen(false); }, 200);
        });

        document.addEventListener('click', function (e) {
            if (!menu.contains(e.target)) setOpen(false);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) {
                setOpen(false);
                btn.focus();
            }
        });
    });
})();
