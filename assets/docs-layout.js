(function () {
    function syncTopbarHeight() {
        var bar = document.querySelector(".doc-topbar");
        if (!bar) return;
        var px = Math.ceil(bar.getBoundingClientRect().height) + 8;
        document.documentElement.style.setProperty("--doc-topbar-h", px + "px");
    }

    function init() {
        syncTopbarHeight();
        window.addEventListener("resize", function () {
            requestAnimationFrame(syncTopbarHeight);
        });
        var bar = document.querySelector(".doc-topbar");
        if (bar && typeof ResizeObserver !== "undefined") {
            new ResizeObserver(function () {
                syncTopbarHeight();
            }).observe(bar);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
