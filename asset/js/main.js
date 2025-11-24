//slide-showbanner
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides((slideIndex += n));
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// Tự động chuyển slide sau mỗi 6 giây
setInterval(() => {
  plusSlides(1);
}, 6000);

//section-product
document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".product-slider");
  const prevBtn = document.querySelector(".slider-prev");
  const nextBtn = document.querySelector(".slider-next");
  const cards = document.querySelectorAll(".product-card");
  const paginationDots = document.querySelectorAll(".pagination-dot");

  const cardWidth = cards[0].offsetWidth + 15;
  const visibleCards = 5;

  function updatePagination() {
    const scrollLeft = slider.scrollLeft;
    const currentIndex = Math.round(scrollLeft / (cardWidth * visibleCards));

    paginationDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  prevBtn.addEventListener("click", function () {
    slider.scrollLeft -= cardWidth * visibleCards;
    setTimeout(updatePagination, 300); // delay nhỏ để cập nhật sau scroll
  });

  nextBtn.addEventListener("click", function () {
    slider.scrollLeft += cardWidth * visibleCards;
    setTimeout(updatePagination, 300);
  });

  slider.addEventListener("scroll", function () {
    updatePagination();
  });

  // Khởi tạo ban đầu
  updatePagination();
});

// aside-product-list
document.addEventListener("DOMContentLoaded", function () {
  // Find all carousel containers on the page
  const carouselContainers = document.querySelectorAll(".carousel-container");

  carouselContainers.forEach(function (carouselContainer) {
    const productGrid = carouselContainer.querySelector(".product-grid");
    const prevButton = carouselContainer.querySelector(".prev-button");
    const nextButton = carouselContainer.querySelector(".next-button");
    const productItems = carouselContainer.querySelectorAll(".product-item");

    const totalItems = productItems.length;
    let currentPosition = 0;
    let itemsPerView = 5; // Default number of items to show

    // Adjust items per view based on screen width
    function adjustItemsPerView() {
      if (window.innerWidth < 768) {
        itemsPerView = 2;
      } else if (window.innerWidth < 992) {
        itemsPerView = 3;
      } else if (window.innerWidth < 1200) {
        itemsPerView = 4;
      } else {
        itemsPerView = 5;
      }
      initializeCarousel();
    }

    function calculateItemWidth() {
      const containerWidth = carouselContainer.offsetWidth;
      return containerWidth / itemsPerView - 20;
    }

    function initializeCarousel() {
      const itemWidth = calculateItemWidth();

      productItems.forEach((item) => {
        item.style.minWidth = `${itemWidth}px`;
        item.style.maxWidth = `${itemWidth}px`;
      });

      // Reset position when resizing
      goToPosition(0);
      updateNavButtons();
    }

    function goToPosition(position) {
      // Clamp position within bounds
      position = Math.max(0, Math.min(position, totalItems - itemsPerView));

      currentPosition = position;

      const itemWidth = calculateItemWidth();
      const margin = 20;
      const slideAmount = position * (itemWidth + margin);

      productGrid.style.transition = "transform 0.5s ease";
      productGrid.style.transform = `translateX(-${slideAmount}px)`;

      updateNavButtons();
    }

    function updateNavButtons() {
      prevButton.classList.toggle("disabled", currentPosition === 0);
      nextButton.classList.toggle(
        "disabled",
        currentPosition >= totalItems - itemsPerView
      );
    }

    // Initialize event listeners
    prevButton.addEventListener("click", () => {
      if (currentPosition > 0) {
        goToPosition(currentPosition - 1);
      }
    });

    nextButton.addEventListener("click", () => {
      if (currentPosition < totalItems - itemsPerView) {
        goToPosition(currentPosition + 1);
      } else {
        // Loop back to the beginning
        goToPosition(0);
      }
    });

    // Auto-play functionality
    let autoPlayInterval;

    function startAutoPlay() {
      // Clear any existing interval first
      stopAutoPlay();

      autoPlayInterval = setInterval(() => {
        if (currentPosition < totalItems - itemsPerView) {
          goToPosition(currentPosition + 1);
        } else {
          goToPosition(0);
        }
      }, 3000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    // Handle visibility change (tab switching)
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    // Touch events support
    let touchStartX = 0;
    let touchEndX = 0;

    productGrid.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      },
      { passive: true }
    );

    productGrid.addEventListener(
      "touchend",
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
      },
      { passive: true }
    );

    function handleSwipe() {
      const difference = touchStartX - touchEndX;
      const threshold = 50; // Minimum swipe distance

      if (difference > threshold) {
        // Swipe left - next slide
        if (currentPosition < totalItems - itemsPerView) {
          goToPosition(currentPosition + 1);
        }
      } else if (difference < -threshold) {
        // Swipe right - previous slide
        if (currentPosition > 0) {
          goToPosition(currentPosition - 1);
        }
      }
    }

    // Initialize and start autoplay
    adjustItemsPerView();
    startAutoPlay();

    // Pause autoplay on hover/touch
    carouselContainer.addEventListener("mouseenter", stopAutoPlay);
    carouselContainer.addEventListener("mouseleave", startAutoPlay);

    // Handle window resize
    window.addEventListener("resize", adjustItemsPerView);
  });
});
// MOdal
document.addEventListener("DOMContentLoaded", function () {
  const searchIcons = document.querySelectorAll(".search-icon"); // Đổi thành querySelectorAll
  const modal = document.querySelector(".modal");
  const closeButton = document.querySelector(".close-button");

  // Lặp qua tất cả các icon kính lúp
  searchIcons.forEach(function (searchIcon) {
    searchIcon.addEventListener("click", function () {
      modal.style.display = "flex"; // Đổi thành flex để căn giữa
    });
  });

  // Khi click nút đóng (✕) => ẩn modal
  closeButton.addEventListener("click", function () {
    modal.style.display = "none";
  });

  // Khi click ra ngoài modal-content => ẩn modal
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

// fixed-action
document.addEventListener("DOMContentLoaded", function () {
  const fabMain = document.querySelector(".fab-main");
  const fabOptions = document.querySelector(".fab-options");

  fabMain.addEventListener("click", function () {
    this.classList.toggle("active");
    if (fabOptions.style.display === "flex") {
      fabOptions.style.display = "none";
    } else {
      fabOptions.style.display = "flex";
    }
  });

  // Close the menu when clicking outside
  document.addEventListener(
    "click",
    function (event) {
      if (!event.target.closest(".fab-container")) {
        fabMain.classList.remove("active");
        fabOptions.style.display = "none";
      }
    },
    true
  );
});
