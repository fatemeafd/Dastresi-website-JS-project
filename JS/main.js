import Swiper from "swiper/bundle";
import "swiper/css/bundle";
import "./menu/menu.js";

new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".mySwiper .swiper-pagination",
    clickable: true,
  },
});

const sliderDefaults = {
  rtl: true,
  spaceBetween: 16,
  slidesPerView: 2.2,
  breakpoints: {
    640: { slidesPerView: 3.2, spaceBetween: 16 },
    768: { slidesPerView: 4.2, spaceBetween: 18 },
    1024: { slidesPerView: 5.2, spaceBetween: 20 },
    1280: { slidesPerView: 6, spaceBetween: 24 },
  },
};

new Swiper(".categorySwiper", {
  ...sliderDefaults,
  navigation: {
    nextEl: ".categorySwiper-next",
    prevEl: ".categorySwiper-prev",
  },
});

new Swiper(".newArrivalsSwiper", {
  rtl: true,
  spaceBetween: 16,
  slidesPerView: 1.5,
  breakpoints: {
    480: { slidesPerView: 2.2, spaceBetween: 16 },
    768: { slidesPerView: 3.2, spaceBetween: 18 },
    1024: { slidesPerView: 4, spaceBetween: 20 },
    1280: { slidesPerView: 5, spaceBetween: 24 },
  },
  navigation: {
    nextEl: ".newArrivalsSwiper-next",
    prevEl: ".newArrivalsSwiper-prev",
  },
});

new Swiper(".bestSellersSwiper", {
  rtl: true,
  spaceBetween: 16,
  slidesPerView: 1.5,
  breakpoints: {
    480: { slidesPerView: 2.2, spaceBetween: 16 },
    768: { slidesPerView: 3.2, spaceBetween: 18 },
    1024: { slidesPerView: 4, spaceBetween: 20 },
    1280: { slidesPerView: 5, spaceBetween: 24 },
  },
  navigation: {
    nextEl: ".bestSellersSwiper-next",
    prevEl: ".bestSellersSwiper-prev",
  },
});

new Swiper(".blogSwiper", {
  slidesPerView: 1.2,
  spaceBetween: 12,
  navigation: {
    nextEl: ".blogSwiper .swiper-button-next",
    prevEl: ".blogSwiper .swiper-button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 2.2,
      spaceBetween: 16,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1280: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});

function startDealTimer() {
  const timerEl = document.getElementById("deal-timer");
  if (!timerEl) return;

  const tick = () => {
    const now = new Date();
    const end = new Date();
    end.setHours(24, 0, 0, 0);

    const diff = end - now;
    const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(
      2,
      "0",
    );
    const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");

    timerEl.textContent = `${hours}:${minutes}:${seconds}`;
  };

  tick();
  setInterval(tick, 1000);
}

startDealTimer();

document.getElementById("back-to-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
