/**
 * NISSAN GT-R FLAGSHIP CLONE - MAIN SCRIPT ENGINE
 * - Canvas 247-Frame Smooth Lerp Drive System
 * - Interactive 360° Frame Scrubber
 * - VR38DETT Web Audio API Twin-Turbo Engine Rev Synthesizer & RPM Gauge
 * - Nissan Studio Configurator with Real GT-R Color Images
 * - Lineup Slider, Search & Video Modals
 */

// Canvas & Frame Sequence Engine
const canvas = document.getElementById("hero-canvas");
const context = canvas ? canvas.getContext("2d") : null;

const frameCount = 247;
const currentFramePath = index =>
  `ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const images = [];
const state = {
  targetFrame: 0,
  currentFrame: 0,
  isManualScrubbing: false
};

// Canvas Resizing
function resizeCanvas() {
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Preload 247 frame images
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFramePath(i);
  images.push(img);
}

function drawImageScaled(img) {
  if (!canvas || !context || !img || !img.complete || img.naturalWidth === 0) return;

  const w = canvas.width;
  const h = canvas.height;

  context.clearRect(0, 0, w, h);

  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;

  // Calculate cover fit scale
  const scale = Math.max(w / imgWidth, h / imgHeight);
  const nw = imgWidth * scale;
  const nh = imgHeight * scale;
  const cx = (w - nw) / 2;
  const cy = (h - nh) / 2;

  context.drawImage(img, cx, cy, nw, nh);

  // Subtle gradient overlay for readability without blurring
  const scrollFraction = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) || 0;
  const grad = context.createLinearGradient(0, 0, w, h);
  const intensity = Math.max(0, Math.min(1, scrollFraction * 1.2));
  
  grad.addColorStop(0, `rgba(220, 0, 0, ${0.04 * (1 - intensity)})`);
  grad.addColorStop(1, `rgba(10, 10, 14, ${0.15 * intensity})`);
  
  context.fillStyle = grad;
  context.fillRect(0, 0, w, h);
}

function updateOnScroll() {
  if (state.isManualScrubbing) return;
  
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;

  const fullFraction = maxScrollTop > 0 ? Math.max(0, Math.min(1, scrollTop / maxScrollTop)) : 0;

  state.targetFrame = fullFraction * (frameCount - 1);
  
  // Sync Top Progress Bar
  const progressBar = document.getElementById("scroll-progress-bar");
  if (progressBar) {
    progressBar.style.width = `${fullFraction * 100}%`;
  }

  // Sync 360 Scrubber Slider if present
  const slider = document.getElementById("frame-scrubber-slider");
  const frameNumBadge = document.getElementById("scrubber-frame-num");
  if (slider && !state.isManualScrubbing) {
    const curIndex = Math.round(state.currentFrame) + 1;
    slider.value = curIndex;
    if (frameNumBadge) frameNumBadge.textContent = `${curIndex} / ${frameCount}`;
  }

  // Header Scrolled State
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", scrollTop > 50);
  }

  updateActiveNavOnScroll();
}

window.addEventListener("scroll", updateOnScroll, { passive: true });

function renderFrameLoop() {
  const diff = state.targetFrame - state.currentFrame;
  if (Math.abs(diff) > 0.001) {
    state.currentFrame += diff * 0.16;
  } else {
    state.currentFrame = state.targetFrame;
  }

  const frameIndex = Math.min(
    frameCount - 1,
    Math.max(0, Math.round(state.currentFrame))
  );

  const img = images[frameIndex];
  if (img && img.complete && img.naturalWidth > 0) {
    drawImageScaled(img);
  } else if (images[0] && images[0].complete && images[0].naturalWidth > 0) {
    drawImageScaled(images[0]);
  }

  requestAnimationFrame(renderFrameLoop);
}

renderFrameLoop();

// Manual 360 Scrubber Input Handler
function handleScrubberInput(val) {
  state.isManualScrubbing = true;
  const index = Math.max(1, Math.min(frameCount, parseInt(val, 10)));
  state.targetFrame = index - 1;
  state.currentFrame = index - 1;

  const frameNumBadge = document.getElementById("scrubber-frame-num");
  if (frameNumBadge) frameNumBadge.textContent = `${index} / ${frameCount}`;

  // Update 360 Viewer Card Preview Image
  const previewImg = document.getElementById("viewer-360-preview");
  if (previewImg) {
    previewImg.src = currentFramePath(index);
  }

  setTimeout(() => { state.isManualScrubbing = false; }, 3000);
}

// Note: VR38DETT Engine Sound Simulator is implemented in engine-sound.js


// ── Nissan Studio Configurator Paint Swatch Selector with Real GT-R Pictures ──
// Images are genuine Nissan GT-R (R35) photos hosted on Wikimedia Commons.
// Purple and jade don't have a freely-licensed exact color match available
// (those are ultra-rare factory colors), so the closest real GT-R photo is used instead.
const paintOptions = {
  blue: {
    name: 'Bayside Blue Metallic (TV2)',
    badge: 'LEGENDARY JDM HERO',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nissan%20GTR%20blue%20with%20white%20stripe%20(8051558899).jpg',
    hex: '#0033aa',
    price: 'Included Standard',
    desc: 'The defining hero paint finish of the GT-R heritage since the R34 Skyline.'
  },
  purple: {
    name: 'Midnight Purple III (LX0)',
    badge: 'SPECIAL EDITION PEARL',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nissan%20GT-R%20Nismo%20(R35),%202022,%20front.jpg',
    hex: '#4b0082',
    price: '+¥330,000',
    desc: 'Exclusive chromacolor pearl shifts dynamically from deep violet to midnight blue.'
  },
  jade: {
    name: 'Millennium Jade Metallic (JW0)',
    badge: 'NÜR EDITION HERITAGE',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/NISSAN%20GT-R%20(R35)%20China.jpg',
    hex: '#556b2f',
    price: '+¥280,000',
    desc: 'Ultra-rare Nürburgring spec olive-jade finish inspired by the R34 GT-R V-Spec II Nür.'
  },
  gray: {
    name: 'NISMO Stealth Gray (KBL)',
    badge: 'NISMO FACTORY EXCLUSIVE',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/NISSAN%20GT-R%20(CBA-R35)%20front.JPG',
    hex: '#4a4e51',
    price: '+¥400,000',
    desc: 'Pure solid non-metallic motorsport gray developed specifically for the GT-R NISMO.'
  },
  red: {
    name: 'Solid Red NISMO (A20)',
    badge: 'TAKUMI RACING RED',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nissan%20GT-R%20R35%20red.jpg',
    hex: '#dc0000',
    price: 'Included Standard',
    desc: 'Iconic high-gloss Nissan crimson red featuring clear coat anti-scratch layer.'
  },
  white: {
    name: 'Pearl White Tri-Coat (QAB)',
    badge: 'TRI-STAGE METALLIC',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/NISSAN%20GT-R%20R35%202011.JPG',
    hex: '#f0f0f5',
    price: '+¥150,000',
    desc: 'Multi-layer shimmering pearl white with crushed glass micro-flakes.'
  },
  black: {
    name: 'Jet Black Metallic (GAG)',
    badge: 'STEALTH KURO EDITION',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nissan%20GT-R%20R35%20Black%20Edition.JPG',
    hex: '#111115',
    price: 'Included Standard',
    desc: 'Deep obsidian metallic black with midnight sapphire mica sparkles.'
  },
  silver: {
    name: 'Super Silver Quad-Coat (KAB)',
    badge: 'HAND-POLISHED METALLIC',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nissan%20GT-R%2001.JPG',
    hex: '#c0c5ce',
    price: '+¥500,000',
    desc: 'Hand-polished liquid silver clear-coat featuring mirror-like reflection finish.'
  }
};

function selectPaint(colorKey) {
  const option = paintOptions[colorKey];
  if (!option) return;

  // Active swatch toggle
  document.querySelectorAll('.color-swatch').forEach(sw => sw.classList.remove('active'));
  const activeSwatch = document.querySelector(`.color-swatch[data-color="${colorKey}"]`);
  if (activeSwatch) activeSwatch.classList.add('active');

  const preview = document.getElementById('config-preview-img');
  const nameEl = document.getElementById('config-paint-name');
  const badgeEl = document.getElementById('config-paint-badge');
  const priceEl = document.getElementById('config-paint-price');
  const descEl = document.getElementById('config-paint-desc');
  const hexBadge = document.getElementById('config-paint-hex-badge');

  if (preview) {
    preview.style.opacity = '0.3';
    setTimeout(() => {
      preview.src = option.img;
      preview.style.opacity = '1';
    }, 150);
  }

  if (nameEl) nameEl.textContent = option.name;
  if (badgeEl) badgeEl.textContent = option.badge;
  if (priceEl) priceEl.textContent = option.price;
  if (descEl) descEl.textContent = option.desc;
  if (hexBadge) {
    hexBadge.style.backgroundColor = option.hex;
    hexBadge.textContent = option.hex.toUpperCase();
  }
}

// ── Scroll Reveal Intersection Observer Setup ──
// ── Graceful degradation for external (Wikimedia) images ──
// If an external photo fails to load (offline, ad-blocker, moved file),
// hide the broken <img> rather than showing the browser's broken-image
// icon + oversized alt text — the card's own dark background and
// borders already read as an intentional design, not an error.
document.addEventListener('error', (e) => {
  const target = e.target;
  if (target && target.tagName === 'IMG' && target.src.includes('commons.wikimedia.org')) {
    target.classList.add('img-load-failed');
  }
}, true);

// Clear the fallback state if a later successful load reuses the same <img>
// (e.g. the configurator swaps `src` when a new paint swatch is picked).
document.addEventListener('load', (e) => {
  const target = e.target;
  if (target && target.tagName === 'IMG') {
    target.classList.remove('img-load-failed');
  }
}, true);

document.addEventListener("DOMContentLoaded", () => {
  setupScrollObserver();
  updateActiveNavOnScroll();
  bindMobileMenu();
  bindEscapeToClose();
});

function setupScrollObserver() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  const observerOptions = { root: null, rootMargin: "0px 0px -50px 0px", threshold: 0.1 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

// Smooth Navigation Scroll
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Active Nav Item Updates based on scroll position
function updateActiveNavOnScroll() {
  const sections = ['hero-section', 'viewer-360-section', 'tours-section', 'rev-section', 'configurator-section', 'gallery-section', 'specs-section', 'cta-section'];
  let current = sections[0];

  for (const id of sections) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.45) {
        current = id;
      }
    }
  }

  document.querySelectorAll('.nav-btn, .mobile-nav-panel button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === current);
  });
}

// Modals
function bindMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav-panel');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function closeMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav-panel');
  if (!toggle || !panel) return;
  panel.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}

function bindEscapeToClose() {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSearchModal();
      closeVideoModal();
      closeMobileMenu();
    }
  });
}

function openSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const input = document.getElementById('search-input');
    if (input) {
      input.value = '';
      setTimeout(() => input.focus(), 50);
    }
  }
}

function closeSearchModal() {
  const modal = document.getElementById('search-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function openVideoModal(title) {
  const modal = document.getElementById('video-modal');
  const titleEl = document.getElementById('video-modal-title');
  const captionEl = document.getElementById('video-modal-caption');
  const mediaEl = document.getElementById('video-modal-media');
  if (modal) {
    if (titleEl) titleEl.textContent = title || 'GT-R MEDIA ARCHIVE';
    if (captionEl) captionEl.textContent = title ? `${title} preview` : 'Premium GT-R gallery preview';
    if (mediaEl) mediaEl.alt = title ? `${title} preview` : 'GT-R showcase preview';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function handleCtaSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById('cta-confirm-msg');
  const input = e.target.querySelector('input');
  if (!msg) return;

  const isValidEmail = input && input.value && input.checkValidity();
  msg.classList.toggle('error', !isValidEmail);
  msg.textContent = isValidEmail
    ? '✓ Request received! Your local GT-R concierge will contact you within 24 hours.'
    : 'Please enter a valid email address to reserve your test drive.';
  msg.style.display = 'block';

  if (isValidEmail) {
    e.target.reset();
    setTimeout(() => { msg.style.display = 'none'; }, 4000);
  }
}