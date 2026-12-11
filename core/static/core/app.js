document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-loading-form]").forEach((form) => {
        form.addEventListener("submit", () => {
            const button = form.querySelector("button[type='submit']");
            const label = button?.querySelector("[data-button-label]");
            const status = form.querySelector("[data-loading-status]");

            if (button) button.disabled = true;
            if (label) label.textContent = "Searching...";
            if (status) status.hidden = false;
        });
    });

    const drawer = document.getElementById("history-drawer");
    const backdrop = document.querySelector(".history-backdrop");
    const openButtons = document.querySelectorAll("[data-history-open]");
    const closeButtons = document.querySelectorAll("[data-history-close]");

    const setHistoryOpen = (isOpen) => {
        if (!drawer || !backdrop) return;
        drawer.classList.toggle("is-open", isOpen);
        drawer.setAttribute("aria-hidden", String(!isOpen));
        backdrop.hidden = !isOpen;
        document.body.style.overflow = isOpen ? "hidden" : "";
        openButtons.forEach((btn) => btn.setAttribute("aria-expanded", String(isOpen)));
    };

    openButtons.forEach((btn) => btn.addEventListener("click", () => setHistoryOpen(true)));
    closeButtons.forEach((btn) => btn.addEventListener("click", () => setHistoryOpen(false)));
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && drawer?.classList.contains("is-open")) {
            setHistoryOpen(false);
        }
    });

    const transition = document.getElementById("page-transition");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.addEventListener("pageshow", () => {
        transition?.classList.remove("is-active");
    });

    if (transition && !reducedMotion) {
        document.addEventListener("click", (event) => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const link = event.target.closest("a[href]");
            if (!link) return;
            if (link.target === "_blank" || link.hasAttribute("download")) return;

            const rawHref = link.getAttribute("href");
            if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;

            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;

            event.preventDefault();
            transition.classList.add("is-active");
            window.setTimeout(() => {
                window.location.href = link.href;
            }, 240);
        });
    }
});
