/**
 * script.js
 * Europlex HDPE Product Page – JavaScript
 *
 * Features:
 *  1. Sticky header – appears when scrolling past the hero fold, hides on scroll up
 *  2. Image gallery – thumbnail click swaps main image
 *  3. Hero image zoom – magnifying-glass lens + result panel on hover
 *  4. Mobile nav toggle
 *  5. FAQ accordion
 *  6. Application carousel with prev/next arrows
 *  7. Process tabs
 *  8. Catalogue modal (open / close / form validation)
 */

(function () {
  'use strict';

  /* ============================================================
     1. STICKY HEADER
     Shows when scrolled past the hero section, hides when back.
     Uses IntersectionObserver for performance.
  ============================================================ */
  /* ============================================================
   STICKY HEADER + MAIN NAV
============================================================ */

const mainNav =
document.getElementById("mainNav");

const stickyHeader =
document.getElementById("stickyHeader");

const heroSection =
document.getElementById("hero");

if (
mainNav &&
stickyHeader &&
heroSection
) {

let lastScrollY = window.scrollY;

/* =========================
   INTERSECTION OBSERVER
========================= */

const observer =
  new IntersectionObserver(

    ([entry]) => {

      /* HERO OUT OF VIEW */
      if (!entry.isIntersecting) {

        stickyHeader.classList.add("visible");

        stickyHeader.setAttribute(
          "aria-hidden",
          "false"
        );

        mainNav.classList.add(
          "nav-scrolled"
        );
      }

      /* HERO VISIBLE */
      else {

        stickyHeader.classList.remove(
          "visible"
        );

        stickyHeader.setAttribute(
          "aria-hidden",
          "true"
        );

        mainNav.classList.remove(
          "nav-scrolled"
        );
      }
    },

    {
      threshold: 0,
      rootMargin: "-80px 0px 0px 0px"
    }
  );

observer.observe(heroSection);

/* =========================
   SCROLL DIRECTION
========================= */

window.addEventListener(
  "scroll",
  () => {

    const currentY =
      window.scrollY;

    /* SCROLL UP */
    if (currentY < lastScrollY) {

      mainNav.classList.add(
        "nav-show"
      );

      if (currentY > 120) {

        stickyHeader.classList.add(
          "visible"
        );
      }
    }

    /* SCROLL DOWN */
    else {

      if (currentY > 120) {

        mainNav.classList.remove(
          "nav-show"
        );
      }
    }

    /* TOP RESET */
    if (currentY < 80) {

      stickyHeader.classList.remove(
        "visible"
      );

      mainNav.classList.remove(
        "nav-scrolled"
      );
    }

    lastScrollY = currentY;
  },

  { passive: true }
);
}


  /* ============================================================
   HERO GALLERY SYSTEM
============================================================ */

function initGallery(gallery) {

  const mainImage =
    gallery.querySelector(".mainHeroImg");

  const thumbs =
    gallery.querySelectorAll(".thumb");

  const prevBtn =
    gallery.querySelector(".gallery-prev");

  const nextBtn =
    gallery.querySelector(".gallery-next");

  const galleryMain =
    gallery.querySelector(".gallery-main");

  const zoomLens =
    gallery.querySelector(".zoom-lens");

  const zoomResult =
    gallery.querySelector(".zoom-result");

  if (
    !mainImage ||
    !thumbs.length ||
    !prevBtn ||
    !nextBtn
  ) return;

  let currentIndex = 0;

  /* =========================
     UPDATE IMAGE
  ========================= */

  function updateImage(index) {

    currentIndex = index;

    thumbs.forEach(thumb => {
      thumb.classList.remove("active");
    });

    thumbs[currentIndex]
      .classList.add("active");

    const newSrc =
      thumbs[currentIndex].dataset.full;

    mainImage.style.opacity = "0";

    setTimeout(() => {

      mainImage.src = newSrc;

      mainImage.style.opacity = "1";

      if (zoomResult) {

        zoomResult.style.backgroundImage =
          `url('${newSrc}')`;
      }

    }, 180);
  }

  /* =========================
     THUMB CLICK
  ========================= */

  thumbs.forEach((thumb, index) => {

    thumb.addEventListener(
      "click",
      () => {

        updateImage(index);
      }
    );
  });

  /* =========================
     NEXT
  ========================= */

  nextBtn.addEventListener(
    "click",
    () => {

      currentIndex++;

      if (currentIndex >= thumbs.length) {
        currentIndex = 0;
      }

      updateImage(currentIndex);
    }
  );

  /* =========================
     PREV
  ========================= */

  prevBtn.addEventListener(
    "click",
    () => {

      currentIndex--;

      if (currentIndex < 0) {
        currentIndex = thumbs.length - 1;
      }

      updateImage(currentIndex);
    }
  );

  /* ============================================================
     ZOOM
  ============================================================ */

  if (
    galleryMain &&
    zoomLens &&
    zoomResult
  ) {

    const ZOOM_RATIO = 3;

    function showZoom() {

      zoomLens.style.display = "block";

      zoomResult.style.display = "block";

      zoomResult.style.backgroundImage =
        `url('${mainImage.src}')`;

      zoomResult.style.backgroundSize =
        `${galleryMain.offsetWidth * ZOOM_RATIO}px ${galleryMain.offsetHeight * ZOOM_RATIO}px`;
    }

    function hideZoom() {

      zoomLens.style.display = "none";

      zoomResult.style.display = "none";
    }

    function moveLens(e) {

      e.preventDefault();

      const rect =
        galleryMain.getBoundingClientRect();

      const lensW =
        zoomLens.offsetWidth;

      const lensH =
        zoomLens.offsetHeight;

      let x =
        e.clientX - rect.left;

      let y =
        e.clientY - rect.top;

      x = Math.max(
        lensW / 2,
        Math.min(
          x,
          galleryMain.offsetWidth - lensW / 2
        )
      );

      y = Math.max(
        lensH / 2,
        Math.min(
          y,
          galleryMain.offsetHeight - lensH / 2
        )
      );

      zoomLens.style.left =
        `${x - lensW / 2}px`;

      zoomLens.style.top =
        `${y - lensH / 2}px`;

      zoomResult.style.backgroundPosition =
        `-${(x - lensW / 2) * ZOOM_RATIO}px -${(y - lensH / 2) * ZOOM_RATIO}px`;
    }

    galleryMain.addEventListener(
      "mouseenter",
      showZoom
    );

    galleryMain.addEventListener(
      "mouseleave",
      hideZoom
    );

    galleryMain.addEventListener(
      "mousemove",
      moveLens
    );
  }
}

/* ============================================================
   INIT GALLERIES
============================================================ */

function initAllGalleries() {

  document
    .querySelectorAll(".hero-gallery")
    .forEach(gallery => {

      initGallery(gallery);
    });
}


  /* ============================================================
     4. MOBILE NAV TOGGLE
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ============================================================
     5. FAQ ACCORDION
  ============================================================ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';

      // Close all others
      faqItems.forEach(other => {
        const otherQ = other.querySelector('.faq-question');
        const otherA = other.querySelector('.faq-answer');
        if (otherQ && otherA) {
          otherQ.setAttribute('aria-expanded', 'false');
          otherA.classList.remove('open');
        }
      });

      // Toggle current
      if (!isExpanded) {
        question.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });


  /* ============================================================
     6. APPLICATION CAROUSEL
     Drag-free prev/next arrow navigation with smooth CSS transform.
  ============================================================ */
  const carouselTrack = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (carouselTrack && prevBtn && nextBtn) {
    const cards = carouselTrack.querySelectorAll('.carousel-card');
    const totalCards = cards.length;
    let currentIdx = 0;

    function getVisibleCount() {
      const w = window.innerWidth;
      if (w <= 640) return 1;
      if (w <= 960) return 2;
      return 3; // show ~3 at a time (partial 4th visible)
    }

    function getCardWidth() {
      if (!cards[0]) return 0;
      const cardRect = cards[0].getBoundingClientRect();
      const gap = 20; // matches CSS gap
      return cardRect.width + gap;
    }

    function updateCarousel() {
      const offset = currentIdx * getCardWidth();
      carouselTrack.style.transform = `translateX(-${offset}px)`;

      // Update button states
      prevBtn.disabled = currentIdx === 0;
      nextBtn.disabled = currentIdx >= totalCards - getVisibleCount();
      prevBtn.style.opacity = prevBtn.disabled ? '0.4' : '1';
      nextBtn.style.opacity = nextBtn.disabled ? '0.4' : '1';
    }

    prevBtn.addEventListener('click', () => {
      if (currentIdx > 0) {
        currentIdx--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIdx < totalCards - getVisibleCount()) {
        currentIdx++;
        updateCarousel();
      }
    });

    // Recalculate on resize
    window.addEventListener('resize', () => {
      currentIdx = 0;
      updateCarousel();
    }, { passive: true });

    updateCarousel();
  }


  /* ============================================================
     7. PROCESS TABS
  ============================================================ */
  const processTabs = document.querySelectorAll('.process-tab');
  const processPanels = document.querySelectorAll('.process-panel');

  processTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Deactivate all
      processTabs.forEach(t => t.classList.remove('active'));
      processPanels.forEach(p => p.classList.remove('active'));

      // Activate clicked
      tab.classList.add('active');
      const panel = document.getElementById(`tab-${target}`);
      if (panel) panel.classList.add('active');
    });
  });


  /* =========================
   MODAL FUNCTIONS
========================= */

/* =========================
   BUTTON TRIGGERS
========================= */

const downloadSpecBtn =
  document.getElementById("downloadSpecBtn");

const requestQuoteBtn =
  document.getElementById("requestQuoteBtn");

/* =========================
   OPEN CATALOGUE MODAL
========================= */

if (downloadSpecBtn) {

  downloadSpecBtn.addEventListener(
    "click",
    function (e) {

      e.preventDefault();

      openModal("catalogueModal");
    }
  );
}

/* =========================
   CATALOGUE FORM VALIDATION
========================= */

const catalogueEmail =
  document.getElementById("catalogueEmail");

const cataloguePhone =
  document.getElementById("cataloguePhone");

const catalogueSubmitBtn =
  document.getElementById("catalogueSubmitBtn");

/* =========================
   CHECK FORM
========================= */

/* =========================
   EMAIL VALIDATION
========================= */

function isValidEmail(email) {

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);
}

/* =========================
   VALIDATE FORM
========================= */

function validateCatalogueForm() {

  const emailValue =
    catalogueEmail.value.trim();

  const phoneValue =
    cataloguePhone.value.trim();

  const validEmail =
    isValidEmail(emailValue);

  /* EMAIL ERROR */
  if (
    emailValue !== "" &&
    !validEmail
  ) {

    catalogueEmail.classList.add("input-error");

  } else {

    catalogueEmail.classList.remove("input-error");
  }

  /* BUTTON ACTIVE */
  if (
    validEmail 
  ) {

    catalogueSubmitBtn.disabled = false;

    catalogueSubmitBtn.classList.add("active");

  } else {

    catalogueSubmitBtn.disabled = true;

    catalogueSubmitBtn.classList.remove("active");
  }
}

/* =========================
   EVENTS
========================= */

catalogueEmail.addEventListener(
  "input",
  validateCatalogueForm
);

cataloguePhone.addEventListener(
  "input",
  validateCatalogueForm
);

/* =========================
   OPEN CALLBACK MODAL
========================= */

if (requestQuoteBtn) {

  requestQuoteBtn.addEventListener(
    "click",
    function (e) {

      e.preventDefault();

      openModal("callbackModal");
    }
  );
}

function openModal(id) {

  document
    .getElementById(id)
    .classList.add("active");

    document.body.classList.add("modal-open");
}

function closeModal(modal) {

  modal.classList.remove("active");

  document.body.classList.remove("modal-open");
}

/* =========================
   CLOSE BUTTONS
========================= */

document
  .querySelectorAll(".custom-modal-close")
  .forEach(button => {

    button.addEventListener("click", () => {

      closeModal(
        button.closest(".modal-overlay")
      );
    });
});

/* =========================
   OUTSIDE CLICK
========================= */

document
  .querySelectorAll(".modal-overlay")
  .forEach(modal => {

    modal.addEventListener("click", (e) => {

      if (e.target === modal) {

        closeModal(modal);
      }
    });
});

/* =========================
   ESC CLOSE
========================= */

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    document
      .querySelectorAll(".modal-overlay.active")
      .forEach(modal => {

        modal.classList.remove("active");
      });

      document.body.classList.remove("modal-open");
  }
});

/* =========================
   DEMO OPEN
========================= */

/*
openModal("catalogueModal");

openModal("callbackModal");
*/

  /* ============================================================
    Smooth scroll for all in-page anchor links
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = stickyHeader ? stickyHeader.offsetHeight + 16 : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  const brandTrack = document.getElementById("brandTrack");

  const brandItems = brandTrack.children.length;

  // ONLY START MARQUEE IF ITEMS > 6
  if (brandItems > 6) {

    // DUPLICATE ITEMS FOR INFINITE LOOP
    brandTrack.innerHTML += brandTrack.innerHTML;

    let position = 0;
    let speed = 1;

    function marqueeSlider() {

      position -= speed;

      // RESET POSITION
      if (Math.abs(position) >= brandTrack.scrollWidth / 2) {
        position = 0;
      }

      brandTrack.style.transform = `translateX(${position}px)`;

      requestAnimationFrame(marqueeSlider);
    }

    marqueeSlider();
  }

 /* =========================
   PROCESS DATA
========================= */

const processData = [
  {
    tab: "Raw Material",

    title: "High-Grade Raw Material Selection",

    description:
      "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",

    points: [
      "PE100 grade material",
      "Optimal molecular weight distribution"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Extrusion",

    title: "Advanced Extrusion Technology",

    description:
      "Precision-controlled extrusion ensures consistent wall thickness and dimensional accuracy.",

    points: [
      "Automated pressure monitoring",
      "Consistent output quality"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },
  {
    tab: "Cooling",

    title: "Efficient Cooling Process",

    description:
      "Controlled cooling systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Sizing",

    title: "Efficient Sizing Process",

    description:
      "Controlled cooling systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Quality Control",

    title: "Efficient Quality Control Process",

    description:
      "Controlled cooling systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Marking",

    title: "Efficient Marking Process",

    description:
      "Controlled cooling systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Cooling",

    title: "Efficient Cooling Process",

    description:
      "Controlled cooling systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Cutting",

    title: "Efficient Cutting Process",

    description:
      "Controlled Cutting systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  },

  {
    tab: "Packaging",

    title: "Efficient Packaging Process",

    description:
      "Controlled Packaging systems improve pipe durability and structural integrity.",

    points: [
      "Uniform cooling tanks",
      "Enhanced structural strength"
    ],

    images: [
      "images/hero-1.webp",
      "images/hero-1.webp"
    ]
  }
];

/* =========================
   VARIABLES
========================= */

let currentTab = 0;
let currentSlide = 0;

const processSlides =
  document.getElementById("processSlides");

const tabsContainer =
  document.getElementById("processTabs");

const processTitle =
  document.getElementById("processTitle");

const processDescription =
  document.getElementById("processDescription");

const processList =
  document.getElementById("processList");

const stepBadge =
  document.getElementById("stepBadge");

/* =========================
   CREATE TABS
========================= */

processData.forEach((item, index) => {

  const button = document.createElement("button");

  button.className = "tab-btn";

  button.textContent = item.tab;

  if (index === 0) {
    button.classList.add("active");
  }

  button.addEventListener("click", () => {

    currentTab = index;
    currentSlide = 0;

    renderProcess();

    document.querySelectorAll(".tab-btn")
      .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
  });

  tabsContainer.appendChild(button);
});

/* =========================
   RENDER PROCESS
========================= */

function renderProcess() {

  const item = processData[currentTab];

  /* TITLE */
  processTitle.textContent = item.title;

  /* DESCRIPTION */
  processDescription.textContent = item.description;

  /* STEP BADGE */
  stepBadge.textContent =
    `Step ${currentTab + 1}/${processData.length}: ${item.tab}`;

  /* LIST */
  processList.innerHTML = "";

  item.points.forEach(point => {

    const li = document.createElement("li");

    li.textContent = point;

    processList.appendChild(li);
  });

  /* IMAGES */
  processSlides.innerHTML = "";

  item.images.forEach(image => {

    const slide = document.createElement("div");

    slide.className = "process-slide";

    slide.innerHTML = `
      <img src="${image}" alt="">
    `;

    processSlides.appendChild(slide);
  });

  updateSlider();
}


function updateActiveTab() {

  document.querySelectorAll(".tab-btn")
    .forEach((btn, index) => {

      btn.classList.toggle(
        "active",
        index === currentTab
      );
    });
}

/* =========================
   UPDATE SLIDER
========================= */

function updateSlider() {

  const slideWidth =
    document.querySelector(".process-slide").clientWidth;

  processSlides.style.transform =
    `translateX(-${currentSlide * slideWidth}px)`;
}

/* =========================
   NEXT
========================= */

function nextSlide() {

  const totalSlides =
    processData[currentTab].images.length;

  currentSlide++;

  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  }

  updateSlider();
}

/* =========================
   PREVIOUS
========================= */

function prevSlide() {

  const totalSlides =
    processData[currentTab].images.length;

  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  }

  updateSlider();
}

/* =========================
   EVENTS
========================= */

document.getElementById("nextBtn")
  .addEventListener("click", nextSlide);

document.getElementById("prevBtn")
  .addEventListener("click", prevSlide);

/* =========================
   MOBILE NEXT SECTION
========================= */

document.getElementById("mobileNext")
  .addEventListener("click", () => {

    currentTab++;

    if (currentTab >= processData.length) {
      currentTab = 0;
    }

    currentSlide = 0;

    renderProcess();

    updateActiveTab();
});

/* =========================
   MOBILE PREVIOUS SECTION
========================= */

document.getElementById("mobilePrev")
  .addEventListener("click", () => {

    currentTab--;

    if (currentTab < 0) {
      currentTab = processData.length - 1;
    }

    currentSlide = 0;

    renderProcess();

    updateActiveTab();
});

/* =========================
   INITIAL
========================= */

renderProcess();

/* =========================
   UPDATE ACTIVE TAB
========================= */

/* =========================
   TESTIMONIAL SLIDER
========================= */

const testimonialsTrack =
  document.getElementById("testimonialsTrack");

/* ORIGINAL CARDS */
const originalCards =
  Array.from(
    testimonialsTrack.querySelectorAll(".testimonial-card")
  );

/* DUPLICATE FOR LOOP */
originalCards.forEach(card => {

  const clone = card.cloneNode(true);

  testimonialsTrack.appendChild(clone);
});

/* VARIABLES */
let position = 0;
let speed = 0.6;
let animationId;
let isPaused = false;

/* TOTAL ORIGINAL WIDTH */
function getLoopWidth() {

  let width = 0;

  originalCards.forEach(card => {

    width += card.offsetWidth + 24;
  });

  return width;
}

/* =========================
   ANIMATE
========================= */

function animateSlider() {

  if (!isPaused) {

    position -= speed;

    const loopWidth = getLoopWidth();

    /* SMOOTH LOOP */
    if (Math.abs(position) >= loopWidth) {

      position = 0;
    }

    testimonialsTrack.style.transform =
      `translateX(${position}px)`;
  }

  animationId =
    requestAnimationFrame(animateSlider);
}

/* =========================
   PAUSE ON HOVER
========================= */

testimonialsTrack.addEventListener(
  "mouseenter",
  () => {

    isPaused = true;
  }
);

testimonialsTrack.addEventListener(
  "mouseleave",
  () => {

    isPaused = false;
  }
);

/* =========================
   START
========================= */

animateSlider();

/* =========================
   HERO GALLERY CLONE
========================= */

const desktopGallery =
  document.querySelector(".desktop-gallery");

const mobileGallery =
  document.querySelector(".mobile-gallery");

/* =========================
   MOVE GALLERY
========================= */

function handleGalleryMove() {

  if (!desktopGallery || !mobileGallery) return;

  /* MOBILE */
  if (window.innerWidth <= 768) {

    /* PREVENT DUPLICATE */
    if (mobileGallery.innerHTML.trim() === "") {

      mobileGallery.innerHTML =
        desktopGallery.innerHTML;
    }

  }

  /* DESKTOP */
  else {

    mobileGallery.innerHTML = "";
  }
}

/* =========================
   INITIAL
========================= */

handleGalleryMove();

initAllGalleries();

/* =========================
   RESIZE
========================= */

window.addEventListener(
  "resize",
  () => {

    handleGalleryMove();

    initAllGalleries();
  }
);

})();
