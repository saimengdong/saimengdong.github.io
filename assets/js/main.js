/* 科技风个人博客 · main.js */
'use strict';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------- 主题初始化 ---------- */
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
const GH_PROFILE = document.body.dataset.githubProfile || 'https://github.com/saimengdong';
[['githubLink'], ['contactGithub']].forEach(([id]) => {
  const el = document.getElementById(id);
  if (el) el.href = GH_PROFILE;
});

/* ---------- 导航滚动效果 + 返回顶部 ---------- */
const navbar = $('#navbar');
const backToTop = $('#backToTop');
const scrollProgress = $('#scrollProgress');
const onScroll = () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  if (navbar) navbar.classList.toggle('scrolled', y > 24);
  if (backToTop) backToTop.classList.toggle('show', y > 360);
  if (scrollProgress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = max > 0 ? `${(y / max) * 100}%` : '0%';
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 移动端导航 ---------- */
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('.nav-link')) navLinks.classList.remove('open');
  });
}

/* ---------- 导航高亮 ---------- */
const sections = $$('main section[id]');
const navItems = $$('.nav-link');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
sections.forEach((s) => spy.observe(s));

/* ---------- 打字机效果 ---------- */
const typewriterEl = $('#typewriter');
if (typewriterEl) {
  const phrases = ['前端工程师 · 全栈开发者', 'Web 技术 · 开源爱好者', '记录学习 · 分享创造', 'Build Something Cool.'];
  let phraseIndex = 0, charIndex = 0, deleting = false;
  const typeTick = () => {
    const phrase = phrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    typewriterEl.textContent = phrase.slice(0, charIndex);
    let delay = deleting ? 36 : 68;
    if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1500; }
    else if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 350; }
    setTimeout(typeTick, delay);
  };
  setTimeout(typeTick, 400);
}

/* ---------- 故障风标题（周期触发） ---------- */
const glitchEl = $('.glitch');
if (glitchEl) {
  setInterval(() => {
    glitchEl.classList.add('glitching');
    setTimeout(() => glitchEl.classList.remove('glitching'), 380);
  }, 3400);
}

/* ---------- 滚动显现 ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- 技能条动画 ---------- */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
$$('.bar-fill').forEach((bar) => barObserver.observe(bar));

/* ---------- 数字滚动 ---------- */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    const duration = 1400, start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(2, -8 * p);
      el.textContent = Math.round(target * (p === 1 ? 1 : eased)).toLocaleString() + (p === 1 && target >= 1000 ? '+' : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
$$('.stat-num').forEach((el) => counterObserver.observe(el));

/* ---------- 技术标签云 ---------- */
const techStack = ['JavaScript', 'TypeScript', 'React', 'Vue 3', 'Node.js', 'Python', 'HTML5', 'CSS3', 'Git', 'Vite', 'Docker', 'Linux', 'Nginx', 'MongoDB', 'PostgreSQL', 'Figma', 'Webpack', 'GraphQL', 'Rust', 'Next.js'];
const techCloud = $('#techCloud');
if (techCloud) {
  techCloud.innerHTML = techStack.map((t) => `<span class="tech-chip">${t}</span>`).join('');
}

/* ---------- 鼠标光晕 ---------- */
const glow = $('#cursorGlow');
if (glow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

/* ---------- 粒子网络背景 ---------- */
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0, height = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * DPR;
    canvas.height = height * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const COUNT = Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 16000));
  const LINK_DIST = 130;
  const mouse = { x: -9999, y: -9999 };
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  const rand = (min, max) => Math.random() * (max - min) + min;
  const particles = Array.from({ length: COUNT }, () => ({
    x: rand(0, window.innerWidth),
    y: rand(0, window.innerHeight),
    vx: rand(-0.35, 0.35),
    vy: rand(-0.35, 0.35),
    r: rand(1.2, 2.6),
    hue: Math.random() < 0.55 ? '34, 211, 238' : '139, 92, 246',
  }));

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = width + 10; else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10; else if (p.y > height + 10) p.y = -10;

      const mdx = mouse.x - p.x, mdy = mouse.y - p.y;
      const dist = Math.hypot(mdx, mdy);
      if (dist < 180 && dist > 0.1) {
        p.x += (mdx / dist) * 0.12;
        p.y += (mdy / dist) * 0.12;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.9)`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${p.hue}, 0.9)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK_DIST) {
          const alpha = (1 - d / LINK_DIST) * 0.35;
          ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    if (mouse.x > -100) {
      for (const p of particles) {
        const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        if (d < 160) {
          ctx.strokeStyle = `rgba(244, 114, 182, ${(1 - d / 160) * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
    }

    if (!reduced && document.visibilityState === 'visible') {
      requestAnimationFrame(draw);
    } else {
      setTimeout(draw, 200);
    }
  };
  draw();
})();
