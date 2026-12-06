
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const progressBar = document.getElementById("scrollProgress");

    // Mobile navigation
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
            navLinks.classList.toggle("is-open", !isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                navLinks.classList.remove("is-open");
            });
        });
    }

    // Scroll progress indicator
    function updateProgress() {
        if (!progressBar) return;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progressBar.style.width = `${progress}%`;
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // Scroll reveal animations
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${(index % 4) * 80}ms`;
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => element.classList.add("is-visible"));
    }

    // Subtle portrait movement on desktop
    const portrait = document.querySelector(".portrait-card");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (portrait && finePointer && !reduceMotion) {
        const art = portrait.closest(".hero-art");

        art.addEventListener("mousemove", event => {
            const bounds = art.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;

            portrait.style.transform =
                `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
        });

        art.addEventListener("mouseleave", () => {
            portrait.style.transform = "";
        });
    }

    // Highlight the current section in the homepage navigation
    const sections = document.querySelectorAll("main section[id]");
    const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    if ("IntersectionObserver" in window && sections.length && sectionLinks.length) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                sectionLinks.forEach(link => {
                    link.classList.toggle(
                        "active-link",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            });
        }, { rootMargin: "-25% 0px -60% 0px" });

        sections.forEach(section => sectionObserver.observe(section));
    }
});

/* CONTACT FORM — demo email handoff */
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (!form || !status) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !email || !subject || !message) {
            status.textContent = "Please complete all fields before sending.";
            return;
        }

        // Replace this with the actual recipient email before publishing.
        const recipient = "aarav.deshmukh@example.com";

        const emailSubject = encodeURIComponent(subject);
        const emailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        status.textContent =
            "Your email application will open with your message prepared.";

        window.location.href =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
    });
});
