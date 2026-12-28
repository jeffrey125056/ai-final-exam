const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

function updateCurrentNavigationLink() {
    navigationLinks.forEach((link) => {
          if (link.getAttribute("href") === window.location.hash) {
                  link.setAttribute("aria-current", "location");
          } else {
                  link.removeAttribute("aria-current");
          }
    });
}

window.addEventListener("hashchange", updateCurrentNavigationLink);
updateCurrentNavigationLink();

const stickerCarousel = document.querySelector("[data-sticker-carousel]");

if (stickerCarousel) {
    const stickers = [
          ["01", "早安！柴犬貼圖"],
          ["02", "收到！柴犬貼圖"],
          ["03", "謝謝你～柴犬貼圖"],
          ["04", "辛苦了！柴犬貼圖"],
          ["05", "加油！柴犬貼圖"],
          ["06", "讚啦！柴犬貼圖"],
          ["07", "好累喔……柴犬貼圖"],
          ["08", "太讚了！柴犬貼圖"],
          ["09", "傻眼……柴犬貼圖"],
          ["10", "哈哈哈哈柴犬貼圖"],
          ["11", "衝啊！柴犬貼圖"],
          ["12", "吃飽飽！柴犬貼圖"],
          ["13", "對不起……柴犬貼圖"],
          ["14", "晚安～柴犬貼圖"],
          ["15", "明天見！柴犬貼圖"],
          ["16", "拜託啦～柴犬貼圖"]
        ];
    const image = stickerCarousel.querySelector("[data-sticker-image]");
    const counter = stickerCarousel.querySelector("[data-sticker-counter]");
    const previousButton = stickerCarousel.querySelector("[data-sticker-previous]");
    const nextButton = stickerCarousel.querySelector("[data-sticker-next]");
    const toggleButton = stickerCarousel.querySelector("[data-sticker-toggle]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let currentSticker = 0;
    let autoplayPaused = reducedMotion.matches;
    let interactionPaused = false;
    let autoplayTimer;

    function showSticker(index) {
          currentSticker = (index + stickers.length) % stickers.length;
          const [number, description] = stickers[currentSticker];

          image.src = `images/sticker-${number}.png`;
          image.alt = description;
          counter.textContent = `${number} / ${stickers.length}`;
    }

    function updateAutoplay() {
          window.clearInterval(autoplayTimer);
          toggleButton.textContent = autoplayPaused ? "播放輪播" : "暫停輪播";
          toggleButton.setAttribute("aria-pressed", String(autoplayPaused));

          if (!autoplayPaused && !interactionPaused && !document.hidden) {
                  autoplayTimer = window.setInterval(() => {
                            showSticker(currentSticker + 1);
                  }, 3500);
          }
    }

    previousButton.addEventListener("click", () => {
          showSticker(currentSticker - 1);
          updateAutoplay();
    });

    nextButton.addEventListener("click", () => {
          showSticker(currentSticker + 1);
          updateAutoplay();
    });

    toggleButton.addEventListener("click", () => {
          autoplayPaused = !autoplayPaused;
          updateAutoplay();
    });

    stickerCarousel.addEventListener("pointerenter", () => {
          interactionPaused = true;
          updateAutoplay();
    });

    stickerCarousel.addEventListener("pointerleave", () => {
          interactionPaused = false;
          updateAutoplay();
    });

    stickerCarousel.addEventListener("focusin", () => {
          interactionPaused = true;
          updateAutoplay();
    });

    stickerCarousel.addEventListener("focusout", (event) => {
          if (!stickerCarousel.contains(event.relatedTarget)) {
                  interactionPaused = false;
                  updateAutoplay();
          }
    });

    document.addEventListener("visibilitychange", updateAutoplay);
    reducedMotion.addEventListener("change", (event) => {
          autoplayPaused = event.matches;
          updateAutoplay();
    });

    updateAutoplay();
}
