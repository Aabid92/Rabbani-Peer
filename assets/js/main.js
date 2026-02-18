/* ================= HELPER: DETECT BASE PATH ================= */

function getBasePath() {
    return window.location.pathname.includes("/pages/") ? "../" : "";
}

/* ================= COMPONENT LOADER ================= */

function loadComponent(id, file, callback) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            const el = document.getElementById(id);
            if (el) {
                el.innerHTML = data;
                if (callback) callback();
            }
        })
        .catch(err => console.error("Component load error:", err));
}

/* ================= INITIALIZE ================= */

document.addEventListener("DOMContentLoaded", function () {

    const base = getBasePath();

    /* Load Header */
    loadComponent("header", base + "components/header.html", function () {
        initMobileMenu();
        initDropdowns();
        initHeaderScrollEffect();
    });

    /* Load Footer */
    loadComponent("footer", base + "components/footer.html");

    /* Page specific features */
    initImageCarousel();
    initQuoteCarousel();
    initDates();
    initBooks(base);
    initVideos(base);
});



/* ================= MOBILE MENU ================= */

function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}



/* ================= DROPDOWNS ================= */

function initDropdowns() {

    const dropdownLinks = document.querySelectorAll(".dropdown > a");
    if (!dropdownLinks.length) return;

    dropdownLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            if (window.innerWidth <= 768) {

                e.preventDefault();

                const parent = this.parentElement;
                const submenu = this.nextElementSibling;

                document.querySelectorAll(".dropdown").forEach(drop => {
                    if (drop !== parent) {
                        drop.classList.remove("open");
                        const sub = drop.querySelector(".submenu");
                        if (sub) sub.classList.remove("active");
                    }
                });

                parent.classList.toggle("open");
                submenu.classList.toggle("active");
            }
        });

    });
}



/* ================= IMAGE CAROUSEL ================= */

function initImageCarousel() {

    const slides = document.querySelectorAll(".image-carousel img");
    if (!slides.length) return;

    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }, 5000);
}



/* ================= QUOTE CAROUSEL ================= */

function initQuoteCarousel() {

    const quoteText = document.getElementById("quote-text");
    if (!quoteText) return;

    const quotes = [
        "The heart that remembers Allah never feels alone.",
        "Purify your soul before seeking knowledge.",
        "Silence is the language of the sincere seeker."
    ];

    let quoteIndex = 0;

    quoteText.textContent = quotes[0];

    setInterval(() => {

        quoteText.style.opacity = 0;

        setTimeout(() => {
            quoteIndex = (quoteIndex + 1) % quotes.length;
            quoteText.textContent = quotes[quoteIndex];
            quoteText.style.opacity = 1;
        }, 500);

    }, 6000);
}



/* ================= DATES ================= */

function initDates() {

    const gregorianEl = document.getElementById("gregorian-date");
    const islamicEl = document.getElementById("islamic-date");

    if (!gregorianEl || !islamicEl) return;

    const today = new Date();

    gregorianEl.innerText = today.toDateString();

    const islamicDate = new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(today);

    islamicEl.innerText = islamicDate + " AH";
}



/* ================= LOAD BOOKS ================= */

function initBooks(base) {

    const container = document.getElementById("books-container");
    if (!container) return;

    fetch(base + "assets/data/books.json")
        .then(res => res.json())
        .then(data => {

            data.forEach(book => {

                const bookCard = document.createElement("div");
                bookCard.classList.add("book-card");

                bookCard.innerHTML = `
                    <img src="${base + book.cover}" alt="${book.title}">
                    <h3>${book.title}</h3>
                    <p>${book.description}</p>
                `;

                bookCard.onclick = () => {
                    window.location.href = base + `pages/book-detail.html?id=${book.id}`;
                };

                container.appendChild(bookCard);
            });
        })
        .catch(err => console.error("Books load error:", err));
}



/* ================= LOAD VIDEOS ================= */

function initVideos(base) {

    const container = document.getElementById("videos-carousel");
    if (!container) return;

    fetch(base + "assets/data/videos.json")
        .then(res => res.json())
        .then(videos => {

            videos.forEach(video => {

                const thumbnail = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

                const card = document.createElement("div");
                card.classList.add("video-card");

                card.innerHTML = `
                    <img src="${thumbnail}" alt="${video.title}">
                    <h3>${video.title}</h3>
                `;

                card.addEventListener("click", () => {
                    window.open(`https://www.youtube.com/watch?v=${video.videoId}`, "_blank");
                });

                container.appendChild(card);
            });

            const nextBtn = document.querySelector(".next-video");
            const prevBtn = document.querySelector(".prev-video");

            if (nextBtn) {
                nextBtn.addEventListener("click", () => {
                    container.scrollBy({ left: 300, behavior: "smooth" });
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener("click", () => {
                    container.scrollBy({ left: -300, behavior: "smooth" });
                });
            }

        })
        .catch(err => console.error("Videos load error:", err));
}



/* ================= HEADER SCROLL EFFECT ================= */

function initHeaderScrollEffect() {

    window.addEventListener("scroll", function () {

        const header = document.querySelector(".main-header");
        if (!header) return;

        if (window.scrollY > 50) {
            header.style.background = "rgba(0,0,0,0.7)";
            header.style.backdropFilter = "blur(5px)";
        } else {
            header.style.background = "transparent";
            header.style.backdropFilter = "none";
        }
    });
}
