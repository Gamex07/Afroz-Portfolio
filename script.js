
/* =====================================
   AFROZ ANSARI — PORTFOLIO JAVASCRIPT
   ===================================== */

console.log("AFROZ ANSARI PORTFOLIO");
console.log("SYSTEM INITIALIZED SUCCESSFULLY");

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}

// LIVE CLOCK — CONSOLE

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-GB");

    console.log("SYSTEM TIME:", time);

}

updateClock();

// FOOTER YEAR

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },
        {
            threshold: 0.25
        }
    );

    sections.forEach(section => observer.observe(section));

}

console.log("ALL SYSTEMS READY.");


/* =========================================
   ADVANCED INTERACTION ENGINE
   ========================================= */

// CURSOR FOLLOWING LIGHT

const cursorGlow = document.createElement("div");
cursorGlow.className = "cursor-glow";
document.body.appendChild(cursorGlow);

if (window.matchMedia("(pointer: fine)").matches) {

    let cursorFrame = null;

    document.addEventListener("mousemove", event => {

        if (cursorFrame) {
            cancelAnimationFrame(cursorFrame);
        }

        cursorFrame = requestAnimationFrame(() => {

            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";

            document.documentElement.style.setProperty(
                "--mouse-x",
                (event.clientX / window.innerWidth * 100) + "%"
            );

            document.documentElement.style.setProperty(
                "--mouse-y",
                (event.clientY / window.innerHeight * 100) + "%"
            );

        });

    });

}

// SCROLL REVEAL ENGINE

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .contact-content"
);

revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    if (element.classList.contains("skill-card")) {
        element.style.transitionDelay =
            (index % 5) * 0.08 + "s";
    }

});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });

}

// 3D CARD TILT

const tiltCards = document.querySelectorAll(
    ".skill-card, .project-card"
);

if (window.matchMedia("(pointer: fine)").matches) {

    tiltCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 10;
            const rotateX = ((y / rect.height) - 0.5) * -10;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });

}

console.log("ADVANCED MOTION ENGINE ONLINE.");


// PROFESSIONAL RESUME PDF EXPORT

function downloadResume() {
    window.print();
}
