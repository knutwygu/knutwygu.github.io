// 子页面左上角的下拉菜单：点击开关，点外面或按 Esc 关闭
(function () {
    document.querySelectorAll('.site-menu').forEach(function (menu) {
        var btn = menu.querySelector('.menu-toggle');

        function setOpen(open) {
            menu.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }

        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            setOpen(!menu.classList.contains('open'));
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
