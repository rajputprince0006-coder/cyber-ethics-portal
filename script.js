// ========== CYBER ETHICS PORTAL – JAVASCRIPT ==========

// ---- Matrix Rain Canvas ----
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const matrixChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*(){}[]<>?/\\|アイウエオカキクケコ';
const fontSize = 13;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = 'rgba(5, 10, 20, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(0, 229, 255, 0.6)';
  ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;
  for (let i = 0; i < drops.length; i++) {
    const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}
setInterval(drawMatrix, 40);

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  // Scroll top button
  const scrollTop = document.getElementById('scrollTop');
  scrollTop.classList.toggle('show', window.scrollY > 400);
  // Active nav link
  updateActiveNav();
});

// ---- Active Nav Link ----
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Scroll to Top ----
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Counter Animation ----
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ---- Intersection Observer for Animations ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      if (entry.target.classList.contains('hero-stats')) animateCounters();
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.principle-card, .safety-card, .crime-card, .about-card, .example-item, .hero-stats').forEach(el => {
  observer.observe(el);
});

// Add CSS for in-view animation
const styleEl = document.createElement('style');
styleEl.textContent = `
  .principle-card, .safety-card, .crime-card, .about-card, .example-item {
    opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s;
  }
  .principle-card.in-view, .safety-card.in-view, .crime-card.in-view, .about-card.in-view, .example-item.in-view {
    opacity: 1; transform: translateY(0);
  }
  .principle-card:nth-child(2) { transition-delay: 0.1s; }
  .principle-card:nth-child(3) { transition-delay: 0.2s; }
  .principle-card:nth-child(4) { transition-delay: 0.3s; }
  .safety-card:nth-child(2) { transition-delay: 0.1s; }
  .safety-card:nth-child(3) { transition-delay: 0.2s; }
  .safety-card:nth-child(4) { transition-delay: 0.1s; }
  .safety-card:nth-child(5) { transition-delay: 0.2s; }
  .safety-card:nth-child(6) { transition-delay: 0.3s; }
`;
document.head.appendChild(styleEl);

// ---- Contact Form ----
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent actual PHP submit for demo
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }
  // Simulate form submission
  const btn = form.querySelector('.submit-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> PROCESSING...';
  btn.disabled = true;
  setTimeout(() => {
    const refId = 'CYB-' + Date.now().toString().slice(-8);
    document.getElementById('refId').textContent = refId;
    const successEl = document.getElementById('formSuccess');
    successEl.classList.add('show');
    btn.innerHTML = '<i class="fas fa-check"></i> SUBMITTED';
    btn.style.background = 'linear-gradient(135deg, #00ff88, #00b4d8)';
    form.querySelectorAll('input, textarea, select').forEach(el => el.disabled = true);
  }, 1800);
});

// ---- Last Updated Footer ----
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const d = new Date();
document.getElementById('lastUpdated').textContent = `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;

// ---- Animated Monitor Lines ----
const monitorContent = document.getElementById('monitorContent');
const liveLines = [
  { text: '$ USER_IP: 192.168.**.***  MASKED', cls: '' },
  { text: '✓ SSL CERTIFICATE: VALID', cls: 'success' },
  { text: '⚠ LOGIN ATTEMPT FROM: UNKNOWN', cls: 'warning' },
  { text: '$ ANALYZING TRAFFIC PATTERNS...', cls: '' },
  { text: '✓ THREAT BLOCKED: PHISHING_URL', cls: 'success' },
  { text: '$ SCANNING EMAIL HEADERS...', cls: '' },
  { text: '⚠ SUSPICIOUS ATTACHMENT DETECTED', cls: 'warning' },
  { text: '✓ QUARANTINE: SUCCESSFUL', cls: 'success' },
  { text: '$ ALL SYSTEMS NOMINAL', cls: 'success' },
];
let lineIndex = 0;
setInterval(() => {
  if (!monitorContent) return;
  const lines = monitorContent.querySelectorAll('.monitor-line');
  if (lines.length > 0) {
    lines[0].remove();
  }
  const line = liveLines[lineIndex % liveLines.length];
  const div = document.createElement('div');
  div.className = 'monitor-line ' + line.cls;
  div.textContent = line.text;
  div.style.animation = 'fadeInLine 0.3s ease';
  monitorContent.appendChild(div);
  lineIndex++;
}, 2500);

const fadeLineStyle = document.createElement('style');
fadeLineStyle.textContent = `@keyframes fadeInLine { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }`;
document.head.appendChild(fadeLineStyle);

// ---- Principle Card hover glow ----
document.querySelectorAll('.principle-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const glow = card.querySelector('.principle-glow');
    if (glow) glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,229,255,0.1) 0%, transparent 60%)`;
  });
});

// ---- Typing effect in hero subtitle ----
const subtitle = document.querySelector('.hero-subtitle');
if (subtitle) {
  const text = subtitle.textContent;
  subtitle.textContent = '';
  let i = 0;
  setTimeout(() => {
    const typing = setInterval(() => {
      subtitle.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(typing);
    }, 60);
  }, 800);
}
