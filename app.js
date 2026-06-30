// ===== SOLUTIONS CAROUSEL (cyclomax style) =====
(function () {
  const track   = document.getElementById('sc-track');
  const dotsWrap = document.getElementById('sc-dots');
  const prevBtn  = document.getElementById('sc-prev');
  const nextBtn  = document.getElementById('sc-next');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.sc-card'));
  let current = 0;
  let auto;

  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 700)  return 1;
    if (w <= 1024) return 3;
    return 4;
  }

  function pageCount() {
    return Math.ceil(cards.length / visibleCount());
  }

  function goTo(n) {
    const pages = pageCount();
    current = ((n % pages) + pages) % pages;
    const vis = visibleCount();
    const cardW = track.parentElement.offsetWidth / vis;
    track.style.transform = `translateX(-${current * vis * cardW}px)`;
    dotsWrap.querySelectorAll('.sc-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < pageCount(); i++) {
      const d = document.createElement('button');
      d.className = 'sc-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Page ' + (i + 1));
      d.addEventListener('click', () => { clearInterval(auto); goTo(i); startAuto(); });
      dotsWrap.appendChild(d);
    }
  }

  function startAuto() {
    clearInterval(auto);
    auto = setInterval(() => goTo(current + 1), 4000);
  }

  function init() {
    const vis = visibleCount();
    cards.forEach(c => {
      c.style.flex    = `0 0 ${100 / vis}%`;
      c.style.minWidth = `${100 / vis}%`;
    });
    buildDots();
    goTo(0);
    startAuto();
  }

  prevBtn && prevBtn.addEventListener('click', () => { clearInterval(auto); goTo(current - 1); startAuto(); });
  nextBtn && nextBtn.addEventListener('click', () => { clearInterval(auto); goTo(current + 1); startAuto(); });

  init();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(init, 150);
  });
})();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '64px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(10,10,26,.97)';
  navLinks.style.padding = '1rem 1.5rem';
  navLinks.style.borderBottom = '1px solid rgba(255,255,255,.08)';
  navLinks.style.backdropFilter = 'blur(20px)';
  navLinks.style.zIndex = '999';
});

// ===== HERO CANVAS PARTICLES =====
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function createParticles() {
  particles = [];
  const count = Math.floor(window.innerWidth / 14);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.6 + 0.1,
      color: Math.random() > 0.5 ? '79,70,229' : '6,182,212'
    });
  }
}
createParticles();

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
    ctx.fill();
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });

  // Draw connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(79,70,229,${0.08 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.proj-filter');
const projCards = document.querySelectorAll('.proj-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp .4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.sol-card, .proj-card, .about-metric').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// ===== CONTACT FORM =====
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
  setTimeout(() => {
    btn.innerHTML = 'Send Message <span>→</span>';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ===== CHATBOT =====
const toggle = document.getElementById('chatbot-toggle');
const panel = document.getElementById('chatbot-panel');
const closeBtn = document.getElementById('chatbot-close');
const messages = document.getElementById('chatbot-messages');
const input = document.getElementById('chatbot-input');
const sendBtn = document.getElementById('chatbot-send');
const openIcon = document.querySelector('.open-icon');
const closeIcon = document.querySelector('.close-icon');

const tips = {
  erp: [
    "💻 Start with a business process audit before coding or configuring an ERP.",
    "⚡ Modular design is key — add accounting, inventory, and sales features incrementally.",
    "📊 Build real-time analytics to give management instant data visibility."
  ],
  edms: [
    "📄 Digitalize documents using OCR for full-text searchable metadata.",
    "🔒 Secure documents with strict role-based access control (RBAC).",
    "⚙️ Automate approval workflows to speed up processes across departments."
  ],
  web: [
    "🌐 Use lazy loading for images to dramatically cut initial load time.",
    "⚡ React + Vite is the fastest combo for modern web apps.",
    "🎨 CSS custom properties (variables) make dark mode and theming effortless.",
    "📱 Always design mobile-first — it forces better layout decisions."
  ],
  start: [
    "🚀 Reach out to VRE LABZ via the Contact form below!",
    "💡 We offer free 30-minute discovery calls to scope your project.",
    "📧 Email us at hello@vrelabz.com for urgent inquiries!"
  ]
};

const generalResponses = {
  hello: "Hey there! 👋 How can VRE LABZ help you today?",
  hi: "Hi! 😊 Ask me about our ERP, EDMS, POS, web development, or robotics solutions!",
  price: "💰 Pricing depends on project scope. Contact us for a free estimate!",
  cost: "💰 We tailor pricing to each project. Fill in our contact form for a quote!",
  erp: "💻 VRE LABZ builds customized ERP software to streamline your operations. Ask for ERP tips!",
  edms: "📄 We develop intelligent document management systems (EDMS) to digitize workflows. Ask for EDMS tips!",
  pos: "🛒 We build modern POS systems for seamless billing and live inventory tracking.",
  web: "🌐 We craft responsive and blazing-fast web applications. Ask for web tips!",
  contact: "📧 Use the Contact section on this page or email hello@vrelabz.com",
  thanks: "You're welcome! 🙌 Feel free to ask anything else.",
  bye: "Goodbye! 👋 Don't hesitate to come back if you have questions."
};

function addMessage(text, sender = 'bot') {
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.innerHTML = `<div class="msg-bubble">${text}</div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function botTyping(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.innerHTML = '<div class="msg-bubble">…</div>';
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  setTimeout(() => {
    div.querySelector('.msg-bubble').textContent = text;
    messages.scrollTop = messages.scrollHeight;
  }, 800);
}

// Tip buttons
document.querySelectorAll('.tip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.tip;
    addMessage(btn.textContent, 'user');
    const arr = tips[key];
    arr.forEach((tip, i) => setTimeout(() => botTyping(tip), i * 1000));
  });
});

function handleUserMessage(msg) {
  if (!msg.trim()) return;
  addMessage(msg, 'user');
  input.value = '';
  const lower = msg.toLowerCase();
  let response = null;

  for (const [key, val] of Object.entries(generalResponses)) {
    if (lower.includes(key)) { response = val; break; }
  }

  if (!response) {
    if (lower.includes('tip') || lower.includes('advice') || lower.includes('help')) {
      response = "💡 Click a Quick Tip button above, or ask me about ERP, EDMS, or web development!";
    } else {
      response = "🤔 Great question! For detailed answers, contact us at hello@vrelabz.com or scroll down to our Contact section.";
    }
  }
  botTyping(response);
}

sendBtn.addEventListener('click', () => handleUserMessage(input.value));
input.addEventListener('keydown', e => { if (e.key === 'Enter') handleUserMessage(input.value); });

toggle.addEventListener('click', () => {
  panel.classList.toggle('open');
  const isOpen = panel.classList.contains('open');
  openIcon.style.display = isOpen ? 'none' : 'inline';
  closeIcon.style.display = isOpen ? 'inline' : 'none';
});

closeBtn.addEventListener('click', () => {
  panel.classList.remove('open');
  openIcon.style.display = 'inline';
  closeIcon.style.display = 'none';
});

// ===== SMOOTH ACTIVE NAV LINKS =====
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinksList.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#fff' : '';
  });
});
