document.addEventListener("DOMContentLoaded", function() {
    const scrollToTopBtn = document.getElementById("scroll-to-top");
    // Scroll-to-Top Button
    window.addEventListener("scroll", () => {
        scrollToTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
    });

    scrollToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
