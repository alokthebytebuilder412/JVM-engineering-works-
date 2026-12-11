document.addEventListener("DOMContentLoaded", function () {
    // --- HERO SLIDER LOGIC ---
    const slides = document.querySelectorAll(".slider-container .slide");
    const nextBtn = document.querySelector(".next-slide");
    const prevBtn = document.querySelector(".prev-slide");

    if (slides.length > 0) {
        let currentSlide = 0;
        let autoSlideInterval;

        function showSlide(index) {
            slides.forEach((slide, idx) => {
                const isActive = idx === index;
                slide.classList.toggle("active", isActive);
                slide.classList.toggle("opacity-100", isActive);
                slide.classList.toggle("opacity-0", !isActive);
                slide.classList.toggle("pointer-events-none", !isActive);
            });
            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            showSlide(next);
            resetTimer();
        }

        function prevSlide() {
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prev);
            resetTimer();
        }

        function resetTimer() {
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextSlide, 5000);
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", nextSlide);
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", prevSlide);
        }

        showSlide(0);
        resetTimer();
    }

    // --- NAVIGATION SIGN LOGIC (+/-) ---
    const submenus = document.querySelectorAll(".has-submenu");

    submenus.forEach((item) => {
        item.addEventListener("mouseenter", () => {
            const sign = item.querySelector(".sign");
            if (sign) sign.textContent = "-";
        });

        item.addEventListener("mouseleave", () => {
            const sign = item.querySelector(".sign");
            if (sign) sign.textContent = "+";
        });
    });
});