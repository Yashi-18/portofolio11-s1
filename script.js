// YASHI® DIGITAL PLAYGROUND — plain JavaScript, easy to customize.

// EDIT THESE PROJECTS to show your own work.
const projects = [
  {
    no: "01",
    title: "StudyFlow",
    type: "REACT APP",
    category: "it",
    description: "A student productivity app built with React.",
    tools: "React · JavaScript · Tailwind CSS",
    word: "StudyFlow",
    bg: "#202d32",
    color: "#b9e8d7",
    url: "https://yashi-18.github.io/StudyFlow",
  },
  {
    no: "01",
    title: "English Vlog 01",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 01",
    bg: "#30251f",
    color: "#f0d7a2",
    url: "https://drive.google.com/file/d/1uJVeprQF-mD4-Mgry0ifoE4poBsfNTU9/view?usp=drive_link",
    thumbnail: "vlog1.png",
  },
  {
    no: "02",
    title: "English Vlog 02",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 02",
    bg: "#252d18",
    color: "#e5ff6b",
    url: "https://drive.google.com/file/d/1uJ1Hx8zhP8Q4QoFtSq9RuM1Xp2HwkuYH/view?usp=drive_link",
    thumbnail: "",
  },
  {
    no: "03",
    title: "English Vlog 03",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 03",
    bg: "#282b34",
    color: "#d5d9ff",
    url: "https://drive.google.com/file/d/1SYynNIg2FV5ClCx_sqKqjHnimfChP1Q3/view?usp=drive_link",
    thumbnail: "",
  },
  {
    no: "04",
    title: "English Vlog 04",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 04",
    bg: "#382b28",
    color: "#f3d9bd",
    url: "",
    thumbnail: "",
  },

  {
    no: "05",
    title: "English Vlog 05",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 05",
    bg: "#293831",
    color: "#c9efda",
    url: "",
    thumbnail: "",
  },
  {
    no: "06",
    title: "English Vlog 06",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 06",
    bg: "#383126",
    color: "#f3e2ae",
    url: "https://drive.google.com/file/d/1vJywUObv28_L5UYfUfjkg_enepGn2N0m/view?usp=drive_link",
    thumbnail: "",
  },
  {
    no: "07",
    title: "English Vlog 07",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 07",
    bg: "#302a3c",
    color: "#e4d5ff",
    url: "https://drive.google.com/file/d/1HJuSom4tjKKXwhNdkvIysGjx1N7fcPI4/view?usp=drivesdk",
    thumbnail: "",
  },
  {
    no: "08",
    title: "English Vlog 08",
    type: "ENGLISH VLOG",
    category: "english",
    description: "An English vlog project.",
    word: "VLOG 08",
    bg: "#29333b",
    color: "#c8e9f5",
    url: "",
    thumbnail:
      "https://drive.google.com/file/d/1MpOoyqIFLJJZ25XOLYoS7-zyvIkif0tt/view?usp=drivesdk",
  },
];

// Put your own images in assets/images and update these filenames/captions.
const photos = [
  { src: "assets/images/devfest.jpg", caption: "A moment worth remembering" },
  {
    src: "assets/images/sosial.jpg",
    caption: "A little part of the journey",
  },
  {
    src: "assets/images/studyflow.png",
    caption: "Something from everyday life",
  },
  { src: "assets/images/mahir.png", caption: "A frame from my world" },
];

// Preloader progress
const preloader = document.getElementById("preloader");
const preBar = document.getElementById("preBar");
const prePercent = document.getElementById("prePercent");
let progress = 0;
const preTimer = setInterval(() => {
  progress += Math.floor(Math.random() * 12) + 7;
  if (progress >= 100) {
    progress = 100;
    clearInterval(preTimer);
    setTimeout(() => preloader.classList.add("hide"), 350);
  }
  preBar.style.width = progress + "%";
  prePercent.textContent = String(progress).padStart(2, "0") + "%";
}, 95);

// Custom cursor
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
function setupCursor() {
  document.querySelectorAll("a,button,.expertise-item").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("large"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("large"));
  });
}
setupCursor();

// Header and reading progress
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", scrollY > 35);
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("scrollLine").style.width =
    (scrollY / max) * 100 + "%";
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((link) =>
    link.addEventListener("click", () => nav.classList.remove("open")),
  );

// Reveal elements
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// Hero parallax — subtle and disabled on small/touch screens
const hero = document.querySelector(".hero");
if (matchMedia("(min-width: 651px) and (hover: hover)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    hero.querySelectorAll("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax);
      el.style.transform = `translateX(${x * amount * 150}px)`;
    });
  });
  hero.addEventListener("mouseleave", () =>
    hero
      .querySelectorAll("[data-parallax]")
      .forEach((el) => (el.style.transform = "")),
  );
}

// Render projects from the data array
const workGrid = document.getElementById("workGrid");

function renderProjects(filter = "it") {
  workGrid.innerHTML = "";
  workGrid.classList.toggle("english-grid", filter === "english");

  const visible = projects.filter((project) => project.category === filter);

  const countLabel = visible.length === 1 ? "PROJECT" : "PROJECTS";

  document.getElementById("workCount").textContent =
    String(visible.length).padStart(2, "0") + " " + countLabel;

  visible.forEach((project) => {
    const card = document.createElement("article");
    card.className = `work-card reveal ${project.category}-card`;

    if (project.category === "it") {
      card.innerHTML = `
        <button class="work-open" aria-label="View ${project.title}">
          <div class="work-art studyflow-art" style="--art-bg:${project.bg};--art-color:${project.color}">
            <div class="art-meta"><span>${project.no} / ${project.type}</span><span>Y® ARCHIVE</span></div>
            <span class="art-word">${project.word}</span>
            <div class="art-bottom"><span>FEATURED PROJECT</span><span>OPEN ↗</span></div>
          </div>
          <div class="work-info"><small>${project.no} — ${project.type}</small><b>${project.title}</b></div>
          <p class="work-description">${project.description}</p>
        </button>
      `;
      card
        .querySelector("button")
        .addEventListener("click", () => openProject(project));
    } else {
      const designClass = `vlog-${project.no}`;
      const visualLabel =
        {
          "01": "THE ART OF LEARNING",
          "02": "A STUDENT JOURNAL",
          "03": "IDEAS IN MOTION",
          "04": "NOTES ON GROWTH",
          "05": "FINDING WORDS",
          "06": "BEYOND THE CLASSROOM",
          "07": "ANOTHER CHAPTER",
          "08": "THE NEXT STORY",
        }[project.no] || "ENGLISH VLOG";

      card.innerHTML = `
        <a class="work-open vlog-link" href="${project.url || "#"}"
          ${project.url ? 'target="_blank" rel="noopener noreferrer"' : ""}
          aria-label="Watch ${project.title}">
          <div class="work-art vlog-art ${designClass}" style="--art-bg:${project.bg};--art-color:${project.color}">
            <div class="vlog-paper">
              <div class="vlog-topline"><span>YASHI® / FIELD NOTES</span><span>VOL. ${project.no}</span></div>
              <div class="vlog-main">
                <div class="vlog-copy">
                  <span class="vlog-kicker">ENGLISH PROJECT · 2026</span>
                  <span class="vlog-title">${visualLabel}</span>
                  <span class="vlog-subtitle">A SHORT VISUAL JOURNAL</span>
                </div>
                <div class="vlog-symbol" aria-hidden="true">
                  <i class="shape shape-one"></i>
                  <i class="shape shape-two"></i>
                  <i class="shape shape-three"></i>
                  <span>${project.no}</span>
                </div>
              </div>
              <div class="vlog-bottomline"><span>LEARN / EXPLORE / EXPRESS</span><span>ENGLISH VLOG</span></div>
            </div>
            <div class="art-bottom"><span>ENGLISH COLLECTION</span><span>WATCH ↗</span></div>
          </div>
          <div class="work-info"><small>${project.no} — ${project.type}</small><b>${project.title}</b></div>
          <p class="work-description">${project.description}</p>
        </a>
      `;
      card.querySelector("a").addEventListener("click", (event) => {
        if (!project.url) {
          event.preventDefault();
          alert("Video link belum ditambahkan.");
        }
      });
    }

    workGrid.appendChild(card);
    revealObserver.observe(card);

    const art = card.querySelector(".work-art");
    art.addEventListener("mousemove", (event) => {
      const rect = art.getBoundingClientRect();
      art.style.setProperty(
        "--x",
        ((event.clientX - rect.left) / rect.width) * 100 + "%",
      );
      art.style.setProperty(
        "--y",
        ((event.clientY - rect.top) / rect.height) * 100 + "%",
      );
    });
  });

  setupCursor();
}

// Default: show IT projects
renderProjects("it");

// Filter buttons
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

// Project modal
const projectModal = document.getElementById("projectModal");
function openProject(project) {
  document.getElementById("modalIndex").textContent = "PROJECT / " + project.no;

  document.getElementById("modalTitle").textContent = project.title;

  document.getElementById("modalDescription").textContent = project.description;

  document.getElementById("modalTools").textContent = project.tools;

  const modalLink = document.getElementById("modalLink");

  if (project.url) {
    modalLink.href = project.url;
    modalLink.style.display = "inline-flex";
  } else {
    modalLink.style.display = "none";
  }

  projectModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectModal.classList.remove("open");
  document.body.style.overflow = "";
}
projectModal
  .querySelectorAll("[data-close]")
  .forEach((button) => button.addEventListener("click", closeProject));

// Scroll-driven story section
const storySteps = [...document.querySelectorAll(".story-step")];
const storyBig = document.getElementById("storyBig");
const storyCurrent = document.getElementById("storyCurrent");
const storyProgress = document.getElementById("storyProgress");
const storyTitles = [
  "START<br><em>SOMEWHERE.</em>",
  "MAKE.<br><em>BREAK.</em>",
  "KEEP<br><em>EXPLORING.</em>",
];
const storyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Number(entry.target.dataset.story);
        storySteps.forEach((step) =>
          step.classList.toggle("active", step === entry.target),
        );
        storyCurrent.textContent = String(index + 1).padStart(2, "0");
        storyBig.innerHTML = storyTitles[index];
        storyProgress.style.width = ((index + 1) / 3) * 100 + "%";
      }
    });
  },
  { threshold: 0.55 },
);
storySteps.forEach((step) => storyObserver.observe(step));

// =====================================================
// PHOTO ARCHIVE — AUTO SCROLL, DRAG & LIGHTBOX
// =====================================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const archiveViewport = document.getElementById("archiveMarquee");
const archiveTrack = document.getElementById("archiveTrack");
const archiveProgress = document.getElementById("archiveProgress");
const archiveFrame = document.getElementById("archiveFrame");

let activePhoto = 0;
let archiveOffset = 0;
let archiveHalfWidth = 0;

let archivePaused = false;
let archiveDragging = false;
let suppressArchiveClick = false;

let pointerStartX = 0;
let pointerLastX = 0;
let dragDistance = 0;
let archiveVelocity = 0;
let lastFrameTime = 0;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const archiveSpeed = reducedMotion ? 0 : 0.035;

// Duplicate cards for seamless movement.
const originalArchiveCards = [
  ...archiveTrack.querySelectorAll(".archive-card"),
];

originalArchiveCards.forEach((card) => {
  const clone = card.cloneNode(true);

  clone.dataset.clone = "true";
  clone.setAttribute("aria-hidden", "true");

  clone.querySelectorAll("img").forEach((img) => {
    img.setAttribute("loading", "lazy");
    img.setAttribute("draggable", "false");
  });

  archiveTrack.appendChild(clone);
});

// Prevent native image dragging.
archiveTrack.querySelectorAll("img").forEach((img) => {
  img.setAttribute("draggable", "false");
});

// Measure one complete set of cards.
function measureArchive() {
  archiveHalfWidth = archiveTrack.scrollWidth / 2;
  updateArchivePosition();
}

function normalizeArchiveOffset() {
  if (!archiveHalfWidth) return;

  while (archiveOffset <= -archiveHalfWidth) {
    archiveOffset += archiveHalfWidth;
  }

  while (archiveOffset > 0) {
    archiveOffset -= archiveHalfWidth;
  }
}

function updateArchivePosition() {
  if (!archiveHalfWidth) return;

  normalizeArchiveOffset();

  archiveTrack.style.transform = `translate3d(${archiveOffset}px, 0, 0)`;

  const progress = Math.min(1, Math.max(0, -archiveOffset / archiveHalfWidth));

  archiveProgress.style.transform = `scaleX(${progress})`;

  const currentFrame = Math.floor(progress * originalArchiveCards.length) + 1;

  archiveFrame.textContent = String(
    Math.min(currentFrame, originalArchiveCards.length),
  ).padStart(2, "0");
}

// Continuous animation.
function animateArchive(time) {
  const delta = lastFrameTime ? Math.min(32, time - lastFrameTime) : 16;

  lastFrameTime = time;

  if (
    !archivePaused &&
    !archiveDragging &&
    !lightbox.classList.contains("open")
  ) {
    archiveOffset -= archiveSpeed * delta;

    archiveOffset += archiveVelocity * delta;
    archiveVelocity *= 0.94;

    if (Math.abs(archiveVelocity) < 0.005) {
      archiveVelocity = 0;
    }
  }

  updateArchivePosition();

  requestAnimationFrame(animateArchive);
}

// Pause when the user is interacting.
archiveViewport.addEventListener("mouseenter", () => {
  archivePaused = true;
});

archiveViewport.addEventListener("mouseleave", () => {
  if (!archiveDragging) archivePaused = false;
});

archiveViewport.addEventListener("focusin", () => {
  archivePaused = true;
});

archiveViewport.addEventListener("focusout", () => {
  if (!archiveDragging) archivePaused = false;
});

// Drag interaction.
archiveViewport.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  if (!event.target.closest(".archive-card")) return;

  archiveDragging = true;
  archivePaused = true;

  pointerStartX = event.clientX;
  pointerLastX = event.clientX;
  dragDistance = 0;
  archiveVelocity = 0;

  archiveViewport.classList.add("is-dragging");
  archiveViewport.setPointerCapture(event.pointerId);
});

archiveViewport.addEventListener("pointermove", (event) => {
  if (!archiveDragging) return;

  const movement = event.clientX - pointerLastX;

  archiveOffset += movement;
  dragDistance += Math.abs(movement);

  archiveVelocity = movement * 0.045;
  pointerLastX = event.clientX;

  updateArchivePosition();
});

function endArchiveDrag() {
  if (!archiveDragging) return;

  archiveDragging = false;
  archiveViewport.classList.remove("is-dragging");

  if (dragDistance > 8) {
    suppressArchiveClick = true;

    setTimeout(() => {
      suppressArchiveClick = false;
    }, 100);
  }

  archivePaused = false;
}

archiveViewport.addEventListener("pointerup", endArchiveDrag);
archiveViewport.addEventListener("pointercancel", endArchiveDrag);
archiveViewport.addEventListener("lostpointercapture", endArchiveDrag);

// Mouse wheel / trackpad movement.
archiveViewport.addEventListener(
  "wheel",
  (event) => {
    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    event.preventDefault();

    archiveOffset -= delta * 0.8;
    archiveVelocity = -delta * 0.006;

    updateArchivePosition();
  },
  { passive: false },
);

// Lightbox.
function showPhoto() {
  const photo = photos[activePhoto];

  lightboxImage.src = photo.src;
  lightboxCaption.textContent = photo.caption;
}

function openPhoto(index) {
  if (suppressArchiveClick) return;

  activePhoto = index;
  showPhoto();

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";

  archivePaused = true;
}

function closePhoto() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";

  archivePaused = false;
}

archiveTrack.addEventListener("click", (event) => {
  if (suppressArchiveClick) return;

  const card = event.target.closest(".archive-card");
  if (!card) return;

  const index = Number(card.dataset.photo);

  if (Number.isInteger(index) && photos[index]) {
    openPhoto(index);
  }
});

document.getElementById("lightboxClose").addEventListener("click", closePhoto);

document.getElementById("lightboxNext").addEventListener("click", () => {
  activePhoto = (activePhoto + 1) % photos.length;
  showPhoto();
});

document.getElementById("lightboxPrev").addEventListener("click", () => {
  activePhoto = (activePhoto - 1 + photos.length) % photos.length;
  showPhoto();
});

// Start after images have a chance to load.
window.addEventListener("load", measureArchive);
window.addEventListener("resize", measureArchive);

archiveTrack.querySelectorAll("img").forEach((img) => {
  if (!img.complete) {
    img.addEventListener("load", measureArchive, { once: true });
  }
});

measureArchive();
requestAnimationFrame(animateArchive);

// Email button — change this to your real email address.
const emailAddress = "siyashidyzaa04@gmail.com";
document.getElementById("emailButton").addEventListener("click", async () => {
  const label = document.getElementById("emailAddress");
  try {
    await navigator.clipboard.writeText(emailAddress);
    label.textContent = "EMAIL COPIED ✓";
  } catch (error) {
    label.textContent = emailAddress;
  }
});

// Replace placeholder social links with your own profile URLs in index.html.
document.querySelectorAll(".social-link").forEach((link) =>
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert(
      "Add your " + link.dataset.social + " profile URL in index.html first.",
    );
  }),
);

// Magnetic buttons on desktop
document.querySelectorAll(".magnetic").forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    if (innerWidth < 650) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
    element.style.transform = `translate(${x}px,${y}px)`;
  });
  element.addEventListener("mouseleave", () => (element.style.transform = ""));
});

// Keyboard shortcuts for overlays
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProject();
    closePhoto();
  }
  if (lightbox.classList.contains("open")) {
    if (event.key === "ArrowRight")
      document.getElementById("lightboxNext").click();
    if (event.key === "ArrowLeft")
      document.getElementById("lightboxPrev").click();
  }
});

/* =========================================
   YASHI® CONTACT EXPERIENCE
========================================= */

// CHANGE THIS TO YOUR REAL EMAIL
const MY_EMAIL = "siyashidyzaa04@gmail.com";

// Elements
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const emailButton = document.querySelector('[data-contact="email"]');
const closeContactButton = document.getElementById("contactModalClose");
const copyEmailButton = document.getElementById("copyEmailButton");
const copyEmailLabel = document.getElementById("copyEmailLabel");
const contactToast = document.getElementById("contactToast");
const contactEmailText = document.getElementById("contactEmailText");

let previousContactFocus = null;
let toastTimer;

// Display email
if (contactEmailText) {
  contactEmailText.textContent = MY_EMAIL;
}

// Open modal
function openContactModal() {
  if (!contactModal) return;

  previousContactFocus = document.activeElement;

  contactModal.classList.add("active");
  contactModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  setTimeout(() => {
    document.getElementById("contactName")?.focus();
  }, 200);
}

// Close modal
function closeContactModal() {
  if (!contactModal) return;

  contactModal.classList.remove("active");
  contactModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  previousContactFocus?.focus();
}

// Email card
emailButton?.addEventListener("click", function (event) {
  event.preventDefault();
  openContactModal();
});

// Close buttons
closeContactButton?.addEventListener("click", closeContactModal);

contactModal?.querySelectorAll("[data-contact-close]").forEach((element) => {
  element.addEventListener("click", closeContactModal);
});

// Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && contactModal?.classList.contains("active")) {
    closeContactModal();
  }
});

// Copy email
copyEmailButton?.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(MY_EMAIL);

    copyEmailLabel.textContent = "COPIED! ✓";
    contactToast?.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      copyEmailLabel.textContent = "COPY EMAIL";
      contactToast?.classList.remove("show");
    }, 2500);
  } catch (error) {
    // Fallback for browsers without Clipboard API
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = MY_EMAIL;
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";

    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    const copied = document.execCommand("copy");
    temporaryInput.remove();

    if (copied) {
      copyEmailLabel.textContent = "COPIED! ✓";
      contactToast?.classList.add("show");

      clearTimeout(toastTimer);

      toastTimer = setTimeout(() => {
        copyEmailLabel.textContent = "COPY EMAIL";
        contactToast?.classList.remove("show");
      }, 2500);
    } else {
      alert("Please copy this email manually: " + MY_EMAIL);
    }
  }
});

// Prepare email from contact form
contactForm?.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const senderEmail = document
    .getElementById("contactSenderEmail")
    .value.trim();
  const subject = document.getElementById("contactSubject").value;
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !senderEmail || !subject || !message) {
    alert("Please complete all fields first.");
    return;
  }

  const emailSubject = encodeURIComponent(subject + " — From " + name);

  const emailBody = encodeURIComponent(
    "Hi Yashi!\n\n" +
      message +
      "\n\n---\n" +
      "Name: " +
      name +
      "\n" +
      "Email: " +
      senderEmail +
      "\n\n" +
      "Sent through your portfolio.",
  );

  const mailtoLink = `mailto:${MY_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

  // Open the visitor's default email application
  window.location.href = mailtoLink;

  closeContactModal();
});
