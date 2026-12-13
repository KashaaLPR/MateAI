document.addEventListener("DOMContentLoaded", () => {
    // 1. Update Tahun Otomatis di Footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Efek Shadow pada Navbar saat Halaman di-Scroll
    const header = document.querySelector(".hdabout");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 3. Animasi Muncul Perlahan (Scroll Reveal)
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 80;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            }
        });
    };

    // Jalankan saat pertama kali dimuat dan saat di-scroll
    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);
});