/**
 * NISSAN GT-R FLAGSHIP CLONE - LIVE TRACK WEATHER & TELEMETRY ENGINE
 * - Fetches or simulates live weather for Yokohama Factory & Nürburgring Circuit
 * - Draws subtle particle overlays (snow, rain, clear sparkles, fog) on weather canvas
 * - Updates live telemetry badge
 */

(function WeatherEngine() {
  'use strict';

  var wCanvas   = document.getElementById('weather-canvas');
  var wCtx      = wCanvas ? wCanvas.getContext('2d') : null;
  var tintEl    = document.getElementById('time-tint-overlay');
  var badge     = document.getElementById('weather-badge');
  var wbIcon    = document.getElementById('wb-icon');
  var wbTemp    = document.getElementById('wb-temp');
  var wbDesc    = document.getElementById('wb-desc');
  var wbLoc     = document.getElementById('wb-location');
  var wbClock   = document.getElementById('wb-clock');
  var wbPeriod  = document.getElementById('wb-period');

  if (!wCtx) return;

  var locations = [
    { name: 'Yokohama Plant', temp: '24°C', desc: 'Clear Track', icon: '☀️' },
    { name: 'Nürburgring Circuit', temp: '18°C', desc: 'Optimal Grip', icon: '🏎️' }
  ];
  var currentLocationIdx = 0;

  var weatherMode = 'clear';
  var particles   = [];

  function resizeWeatherCanvas() {
    wCanvas.width  = window.innerWidth;
    wCanvas.height = window.innerHeight;
    spawnParticles();
  }
  window.addEventListener('resize', resizeWeatherCanvas);
  resizeWeatherCanvas();

  function spawnParticles() {
    particles = [];
    var W = wCanvas.width;
    var H = wCanvas.height;
    var i;

    for (i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 1.5,
        speed: 0.2 + Math.random() * 0.5,
        opacity: 0.15 + Math.random() * 0.3
      });
    }
  }

  function renderParticles() {
    wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      wCtx.beginPath();
      wCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      wCtx.fillStyle = 'rgba(255, 255, 255, ' + p.opacity + ')';
      wCtx.fill();

      p.y -= p.speed;
      if (p.y < 0) {
        p.y = wCanvas.height;
        p.x = Math.random() * wCanvas.width;
      }
    }
    requestAnimationFrame(renderParticles);
  }
  renderParticles();

  function updateClock() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = String(now.getMinutes()).padStart(2, '0');
    var period = hours >= 12 ? 'PM' : 'AM';
    var displayHours = ((hours + 11) % 12) + 1;
    
    if (wbClock) wbClock.textContent = displayHours + ':' + minutes;
    if (wbPeriod) wbPeriod.textContent = period;

    if (tintEl) {
      if (hours >= 20 || hours < 6) {
        tintEl.style.background = 'rgba(0,5,20,0.12)';
      } else if (hours >= 6 && hours < 9) {
        tintEl.style.background = 'rgba(255,140,50,0.05)';
      } else {
        tintEl.style.background = 'transparent';
      }
    }
  }

  function updateLocationBadge() {
    var loc = locations[currentLocationIdx];
    if (wbIcon) wbIcon.textContent = loc.icon;
    if (wbTemp) wbTemp.textContent = loc.temp;
    if (wbDesc) wbDesc.textContent = loc.desc;
    if (wbLoc) wbLoc.textContent = loc.name;
    if (badge) badge.style.display = 'flex';
  }

  if (badge) {
    badge.addEventListener('click', function() {
      currentLocationIdx = (currentLocationIdx + 1) % locations.length;
      updateLocationBadge();
    });
    badge.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        currentLocationIdx = (currentLocationIdx + 1) % locations.length;
        updateLocationBadge();
      }
    });
  }

  updateClock();
  updateLocationBadge();
  setInterval(updateClock, 15000);

  // Fade the badge out near the very bottom of the page — it's fixed
  // in the bottom-left corner, and the footer's links sit there too,
  // so keep it from sitting on top of "Privacy Policy" etc.
  if (badge) {
    var footerFadeDistance = 140;
    var scrollTicking = false;
    function updateBadgeFooterState() {
      var scrollBottom = window.scrollY + window.innerHeight;
      var pageHeight = document.documentElement.scrollHeight;
      var nearBottom = pageHeight - scrollBottom < footerFadeDistance;
      badge.classList.toggle('near-footer', nearBottom);
      scrollTicking = false;
    }
    window.addEventListener('scroll', function() {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateBadgeFooterState);
        scrollTicking = true;
      }
    }, { passive: true });
    updateBadgeFooterState();
  }
})();
