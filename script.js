/* ==========================================
   CHRISTIAN CHILLSPOT
   PREMIUM WEBSITE INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initStickyNavbar();
    initSmoothScroll();
    initActiveNavigation();
    initRevealAnimations();
    initCounters();
    initParallax();
    initBackToTop();
    initLazyImages();
    initFooterYear();

});

/* ==========================================
   PRELOADER
========================================== */

function initLoader() {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.classList.add("hide");

        setTimeout(() => {
            loader.remove();
        }, 700);

    });

}

/* ==========================================
   STICKY NAVBAR
========================================== */

function initStickyNavbar() {

    const navbar = document.querySelector("header");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 100) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }

    });

}

/* ==========================================
   SMOOTH SCROLL
========================================== */

function initSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", e => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

/* ==========================================
   ACTIVE MENU SECTION
========================================== */

function initActiveNavigation() {

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length || !navLinks.length) return;

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;
            const height = section.offsetHeight;

            if (window.scrollY >= top) {
                current = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${current}`
            ) {
                link.classList.add("active");
            }

        });

    });

}

/* ==========================================
   REVEAL ANIMATION
========================================== */

function initRevealAnimations() {

    const reveals = document.querySelectorAll(
        ".service-card, .highlight-card, .gallery-item, .audience-card, .contact-item"
    );

    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    reveals.forEach(item => observer.observe(item));

}

/* ==========================================
   COUNTER ANIMATION
========================================== */

function initCounters() {

    const counters = document.querySelectorAll("[data-counter]");

    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const target =
                parseInt(counter.dataset.counter);

            let current = 0;

            const increment = Math.ceil(target / 100);

            const updateCounter = () => {

                current += increment;

                if (current > target)
                    current = target;

                counter.textContent =
                    current.toLocaleString();

                if (current < target) {
                    requestAnimationFrame(updateCounter);
                }

            };

            updateCounter();

            observer.unobserve(counter);

        });

    });

    counters.forEach(counter =>
        observer.observe(counter)
    );

}

/* ==========================================
   HERO PARALLAX
========================================== */

function initParallax() {

    const hero = document.querySelector("#hero");

    if (!hero) return;

    window.addEventListener("scroll", () => {

        const offset = window.scrollY * 0.4;

        hero.style.backgroundPositionY =
            `${offset}px`;

    });

}

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

function initBackToTop() {

    const btn = document.createElement("button");

    btn.className = "back-to-top";

    btn.innerHTML = "↑";

    document.body.appendChild(btn);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            btn.classList.add("show");

        } else {

            btn.classList.remove("show");

        }

    });

    btn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* ==========================================
   LAZY LOADING IMAGES
========================================== */

function initLazyImages() {

    const images =
        document.querySelectorAll("img[data-src]");

    if (!images.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const img = entry.target;

            img.src = img.dataset.src;

            img.onload = () => {
                img.classList.add("loaded");
            };

            observer.unobserve(img);

        });

    });

    images.forEach(img => observer.observe(img));

}

/* ==========================================
   FOOTER YEAR
========================================== */

function initFooterYear() {

    const year = document.querySelector("#year");

    if (!year) return;

    year.textContent =
        new Date().getFullYear();

}

/* ==========================================
   FLOATING PARTICLES
========================================== */

(function createParticles() {

    const hero = document.querySelector("#hero");

    if (!hero) return;

    for (let i = 0; i < 25; i++) {

        const particle =
            document.createElement("span");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.animationDuration =
            6 + Math.random() * 10 + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        hero.appendChild(particle);

    }

})();

/* ==========================================
   TILT EFFECT CARDS
========================================== */

document.addEventListener("mousemove", e => {

    document.querySelectorAll(".service-card")
        .forEach(card => {

            const rect =
                card.getBoundingClientRect();

            const x =
                e.clientX - rect.left;

            const y =
                e.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 10;

            const rotateX =
                ((y / rect.height) - 0.5) * -10;

            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-5px)`;

        });

});

/* ==========================================
   PERFORMANCE MONITOR
========================================== */

window.addEventListener("load", () => {

    const timing =
        performance.getEntriesByType("navigation")[0];

    if (!timing) return;

    console.log(
        `Christian ChillSpot loaded in ${
            Math.round(timing.loadEventEnd)
        } ms`
    );

});

/* ==========================================
   THE END
========================================== */