// Tailwind Config
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: "#16a34a",
                secondary: "#f97316",
            },
            borderRadius: {
                none: "0px",
                sm: "4px",
                DEFAULT: "8px",
                md: "12px",
                lg: "16px",
                xl: "20px",
                "2xl": "24px",
                "3xl": "32px",
                full: "9999px",
                button: "8px",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                pacifico: ["Pacifico", "serif"],
            },
        },
    },
};

// Mobile Menu Script
document.addEventListener("DOMContentLoaded", function () {
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    mobileMenuBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("open");
    });

    document.addEventListener("click", function (e) {
        if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenu.classList.remove("open");
        }
    });
});

// Scroll Animations Script
document.addEventListener("DOMContentLoaded", function () {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOptions);

    document.querySelectorAll(".animate-fade-in").forEach((el) => {
        observer.observe(el);
    });
});

// Product Tabs Script
document.addEventListener("DOMContentLoaded", function () {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
            const targetTab = this.getAttribute("data-tab");

            tabBtns.forEach((b) => {
                b.classList.remove("tab-active");
                b.classList.add(
                    "bg-gray-100",
                    "text-gray-700",
                    "hover:bg-primary",
                    "hover:text-white",
                );
            });

            this.classList.add("tab-active");
            this.classList.remove(
                "bg-gray-100",
                "text-gray-700",
                "hover:bg-primary",
                "hover:text-white",
            );

            tabContents.forEach((content) => {
                content.classList.add("hidden");
            });

            document.getElementById(targetTab).classList.remove("hidden");
        });
    });
});

// Testimonials Script
document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("testimonial-track");
    const dots = document.querySelectorAll(".testimonial-dot");
    let currentSlide = 0;

    function updateSlide(slideIndex) {
        track.style.transform = `translateX(-${slideIndex * 100}%)`;

        dots.forEach((dot, index) => {
            if (index === slideIndex) {
                dot.classList.remove("bg-gray-300");
                dot.classList.add("bg-primary");
            } else {
                dot.classList.remove("bg-primary");
                dot.classList.add("bg-gray-300");
            }
        });

        currentSlide = slideIndex;
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => updateSlide(index));
    });

    setInterval(() => {
        const nextSlide = (currentSlide + 1) % dots.length;
        updateSlide(nextSlide);
    }, 5000);
});

// Smooth Scroll Script
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                const headerHeight = 96; // Fixed height for better performance (h-24 = 96px)
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });
            }
        });
    });
});

// Background Optimization Script
document.addEventListener("DOMContentLoaded", function () {
    // Preload hero background image
    const heroBgUrl = 'https://readdy.ai/api/search-image?query=Fresh%20organic%20fruits%20vegetables%20grains%20dairy%20products%20arranged%20beautifully%20on%20white%20wooden%20background%20with%20natural%20lighting%20showcasing%20vibrant%20colors%20and%20premium%20quality%20food%20distribution%20warehouse%20modern%20clean%20professional%20setting&width=1920&height=1080&seq=hero1&orientation=landscape';
    
    const img = new Image();
    img.onload = function() {
        // Image loaded successfully
        document.querySelector('.hero-bg').style.backgroundImage = `url('${heroBgUrl}')`;
    };
    img.src = heroBgUrl;
});
