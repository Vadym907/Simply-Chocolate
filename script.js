const menuBtn = document.getElementById('menu');
const burger = document.getElementById('burger');
const closeBtn = document.getElementById('closeBurger');

menuBtn.addEventListener('click', () => {
    burger.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    burger.style.display = 'none';
});
const productsTrack = document.getElementById("track");
const productsCards = document.querySelectorAll(".products_slider--card");
const productsDots = document.getElementById("dots");

const visible = 4;
const gap = 18;

let current = 0;
let productsCardWidth;

for (let i = 0; i < visible; i++) {
    const clone = productsCards[i].cloneNode(true);
    productsTrack.appendChild(clone);
}

const allProductsCards = document.querySelectorAll(".products_slider--card");
const total = productsCards.length;

for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
        current = i;
        moveProducts();
    });

    productsDots.appendChild(dot);
}

function updateProductsWidth() {
    productsCardWidth = allProductsCards[0].offsetWidth + gap;
}

function moveProducts() {
    productsTrack.style.transition = "transform 0.45s ease";
    productsTrack.style.transform = `translateX(-${current * productsCardWidth}px)`;

    document.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
    productsDots.children[current % total].classList.add("active");
}

updateProductsWidth();
const reviewTrack = document.getElementById("reviewTrack");
const reviewCards = document.querySelectorAll(".review_page--content--card");
const reviewDotsContainer = document.querySelector(".review_page--points");
const reviewSection = document.querySelector(".review");

let currentSlide = 0;
const reviewGap = 24;
let cardWidth = 0;
let cardsPerView = 3;

function updateCardsPerView() {
    if (window.innerWidth <= 1140) {
        cardsPerView = 2;
    }
    if (window.innerWidth <= 700) {
        cardsPerView = 1;
    } else {
        cardsPerView = 3;
    }
}

function updateCardWidth() {
    if (reviewCards.length > 0) {
        cardWidth = reviewCards[0].offsetWidth + reviewGap;
    }
}

function createReviewDots() {
    if (!reviewDotsContainer) return;

    reviewDotsContainer.innerHTML = "";
    const totalSlides = reviewCards.length - cardsPerView + 1;

    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement("div");
        dot.classList.add("review_page--points--point");
        if (i === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            currentSlide = i;
            moveReviewSlider();
        });

        reviewDotsContainer.appendChild(dot);
    }
}

function moveReviewSlider() {
    if (!reviewTrack) return;

    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide > reviewCards.length - cardsPerView) {
        currentSlide = reviewCards.length - cardsPerView;
    }

    reviewTrack.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

    const allDots = document.querySelectorAll(".review_page--points--point");
    allDots.forEach(dot => dot.classList.remove("active"));
    if (allDots[currentSlide]) allDots[currentSlide].classList.add("active");
}

// колесо миші
reviewSection.addEventListener("wheel", (e) => {
    e.preventDefault();

    if (e.deltaY > 0) currentSlide++;
    else currentSlide--;

    moveReviewSlider();
}, { passive: false });

function initReviewSlider() {
    updateCardsPerView();
    updateCardWidth();
    createReviewDots();
    moveReviewSlider();
}

window.addEventListener("resize", initReviewSlider);

initReviewSlider();

const modal = document.getElementById('modal');
const openModalBtns = document.querySelectorAll('.openModal');
const closeModalBtn = document.getElementById('closeModal');

openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modal.classList.add('active');
    });
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});