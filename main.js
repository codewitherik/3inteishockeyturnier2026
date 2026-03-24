document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       📱 MOBILE MENU
    ========================== */
    const toggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const overlay = document.getElementById("overlay");

    if (toggle) {
        toggle.addEventListener("click", () => {
            toggle.classList.toggle("active");
            mobileMenu.classList.toggle("active");
            overlay.classList.toggle("active");
        });
    }

    if (overlay) {
        overlay.addEventListener("click", () => {
            toggle.classList.remove("active");
            mobileMenu.classList.remove("active");
            overlay.classList.remove("active");
        });
    }

    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            mobileMenu.classList.remove("active");
            overlay.classList.remove("active");
        });
    });


    /* =========================
       ⏱️ COUNTDOWN
    ========================== */
    const targetDate = new Date("March 28, 2026 07:45:00").getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff <= 0) return;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        const set = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.innerText = value.toString().padStart(2, "0");
        };

        set("days", days);
        set("hours", hours);
        set("minutes", minutes);
        set("seconds", seconds);
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();


    /* =========================
       ✨ TYPEWRITER
    ========================== */
    const typeElement = document.getElementById("typewriter");

    if (typeElement) {
        const text = "Action • Leidenschaft • Nachwuchs • Fairplay";
        let index = 0;

        function typeWriter() {
            if (index < text.length) {
                typeElement.innerHTML += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }

        typeWriter();
    }


    /* =========================
       🔝 SCROLL EFFECT (Navbar Shadow)
    ========================== */
    window.addEventListener("scroll", () => {
        const navbar = document.querySelector(".navbar");
        if (!navbar) return;

        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
        } else {
            navbar.style.boxShadow = "none";
        }
    });

});

// SPONSOREN SLIDER AUTO-SCROLL
const sponsorSlider = document.getElementById("sponsor-slider");
let scrollAmount = 0;
let scrollStep = 1;

function autoScrollSlider() {
    if (!sponsorSlider) return;

    scrollAmount += scrollStep;
    if (scrollAmount >= sponsorSlider.scrollWidth - sponsorSlider.clientWidth || scrollAmount <= 0) {
        scrollStep = -scrollStep; // Richtung umdrehen
    }
    sponsorSlider.scrollLeft = scrollAmount;
    requestAnimationFrame(autoScrollSlider);
}

autoScrollSlider();

const contactForm = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const message = contactForm.message.value.trim();

        if (!name || !email || !message) {
            formMsg.textContent = "Bitte fülle alle Pflichtfelder aus.";
            formMsg.style.color = "#ff5555";
            return;
        }

        // Hier könnte man AJAX / Backend einfügen
        formMsg.textContent = "Danke! Deine Nachricht wurde gesendet.";
        formMsg.style.color = "#00ffcc";

        contactForm.reset();
    });
}

const scrollTopBtn = document.getElementById("scrollTop");

if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}