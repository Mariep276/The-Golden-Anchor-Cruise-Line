/* =====================================================
   THE GOLDEN ANCHOR CRUISE LINE
   MAIN JAVASCRIPT — app.js
   Shared across all eight pages
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= MOBILE NAVIGATION ================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        function closeMenu() {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        /* Close menu after selecting a link */

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                closeMenu();
            });

        });

        /* Close menu when clicking outside */

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }

        });

        /* Close menu using Escape key */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        /* Reset mobile menu when returning to desktop */

        window.addEventListener("resize", function () {

            if (window.innerWidth > 1100) {
                closeMenu();
            }

        });

    }


    /* ================= ACTIVE NAVIGATION ================= */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const normalizedLink = linkPage.split("#")[0];

        if (normalizedLink === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        }

    });


    /* ================= SMOOTH ANCHOR SCROLLING ================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ================= FOOTER COPYRIGHT YEAR ================= */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});