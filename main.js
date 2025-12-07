// منيو الموبايل
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// تابات الخدمات (لو موجودة في الصفحة)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.target;

        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        tabContents.forEach((content) => {
            content.classList.toggle("active", content.id === target);
        });
    });
});

// FAQ أكورديون
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
        item.classList.toggle("open");
    });
});

// سلايدر بسيط في الهيرو (اختياري)
const heroTextSpans = document.querySelectorAll(".hero-rotating-text span");
let currentHeroIndex = 0;

function cycleHeroTexts() {
    if (heroTextSpans.length === 0) return;
    heroTextSpans.forEach((span, index) => {
        span.style.display = index === currentHeroIndex ? "inline" : "none";
    });
    currentHeroIndex = (currentHeroIndex + 1) % heroTextSpans.length;
}

if (heroTextSpans.length > 0) {
    cycleHeroTexts();
    setInterval(cycleHeroTexts, 2500);
}
