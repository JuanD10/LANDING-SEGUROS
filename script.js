/* AutoProtec+ — JS funcional (Rojo Futurista Pro - FIX Comparador) */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('[data-section]');
  const dropdownBtns = document.querySelectorAll('.dropdown-btn');
  const pages = document.querySelectorAll('.page');

  // --- MOBILE MENU ---
  menuToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close menu when clicking any link
  navMenu.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Dropdown toggle (mobile)
  dropdownBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      parent.classList.toggle('open');
      const content = parent.querySelector('.dropdown-content');
      if (content) {
        const visible = parent.classList.contains('open');
        content.style.display = visible ? 'flex' : 'none';
        btn.setAttribute('aria-expanded', visible ? 'true' : 'false');
      }
    });
  });

  // --- SECCIÓNES ---
  function showSection(id) {
    pages.forEach(p => p.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('active');
      window.scrollTo({ top: el.offsetTop - 100, behavior: 'smooth' });
    }
  }

  // Navegación
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const id = link.dataset.section;
      if (id) showSection(id);
    });
  });

  // Iniciar desde hash si existe
  const start = location.hash.replace('#', '') || 'home';
  setTimeout(() => showSection(start), 60);

  /* ---------- DATA IMPORTADA DESDE data.js ---------- */

  // PLANES
  const planesGrid = document.getElementById('planesGrid');
  const planesTable = document.getElementById('planesTable');
  if (typeof PLANS !== 'undefined' && planesGrid) {
    planesGrid.innerHTML = PLANS.map(
      p => `
      <div class="card">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p><strong>Cobertura:</strong> ${p.coverage}</p>
        <p class="price">${p.price}</p>
        <button class="cta small cotizar-btn" data-plan="${p.id}">Cotizar</button>
      </div>
    `
    ).join('');

    planesTable.innerHTML = `
      <table>
        <thead><tr><th>Plan</th><th>Cobertura</th><th>Precio</th><th>Extras</th></tr></thead>
        <tbody>
          ${PLANS.map(
            p => `<tr>
              <td>${p.name}</td>
              <td>${p.coverage}</td>
              <td>${p.price}</td>
              <td>${p.extras.join(' • ')}</td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    `;
  }

  // BENEFICIOS
  const beneficiosList = document.getElementById('beneficiosList');
  if (typeof BENEFITS !== 'undefined' && beneficiosList) {
    beneficiosList.innerHTML = BENEFITS.map(
      b => `
      <div class="card">
        <h3>${b.title}</h3>
        <p>${b.text}</p>
      </div>
    `
    ).join('');
  }

  // TECNOLOGÍA / SERVICIOS
  const serviciosList = document.getElementById('serviciosList');
  if (typeof SERVICES !== 'undefined' && serviciosList) {
    serviciosList.innerHTML = SERVICES.map(
      s => `
      <div class="card">
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </div>
    `
    ).join('');
  }

  // OPINIONES
  const opinionesList = document.getElementById('opinionesList');
  if (typeof OPINIONS !== 'undefined' && opinionesList) {
    opinionesList.innerHTML = OPINIONS.map(
      o => `
      <div class="card">
        <p>${'⭐'.repeat(o.stars)}</p>
        <p>"${o.text}"</p>
        <small>— ${o.author}</small>
      </div>
    `
    ).join('');
  }

  /* ---------- COMPARADOR ---------- */
  const planSelector = document.getElementById('planSelector');
  const planInfo = document.getElementById('planInfo');
  if (typeof PLANS !== 'undefined' && planSelector && planInfo) {
    planSelector.innerHTML = PLANS.map(
      p => `<button class="plan-btn" data-plan-id="${p.id}">${p.name}</button>`
    ).join('');

    planSelector.querySelectorAll('.plan-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        // Cambia estado visual
        planSelector.querySelectorAll('.plan-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const plan = PLANS.find(x => x.id === btn.dataset.planId);
        if (plan) {
          planInfo.innerHTML = `
            <h3>${plan.name}</h3>
            <p><strong>Precio:</strong> ${plan.price}</p>
            <p><strong>Cobertura:</strong> ${plan.coverage}</p>
            <ul>${plan.extras.map(i => `<li>${i}</li>`).join('')}</ul>
            <button class="cta small cotizar-btn" data-plan="${plan.id}">Cotizar este plan</button>
          `;
        }
      });
    });
  }

  /* ---------- COTIZAR BUTTONS ---------- */
  document.body.addEventListener('click', e => {
    const btn = e.target.closest('.cotizar-btn');
    if (btn) {
      const planId = btn.dataset.plan;
      showSection('contacto');
      const form = document.getElementById('cotizaForm');
      if (form) {
        const area = form.querySelector('textarea');
        if (area) area.value = `Interesado en cotización del plan: ${planId}`;
      }
    }
  });

  /* ---------- FORMULARIO MOCK ---------- */
  const form = document.getElementById('cotizaForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const old = btn.textContent;
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      setTimeout(() => {
        alert('Cotización enviada (demo). ¡Gracias! Nos contactaremos pronto.');
        btn.textContent = old;
        btn.disabled = false;
        form.reset();
        showSection('home');
      }, 900);
    });
  }

  /* ---------- FONDO DE PARTÍCULAS ---------- */
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext && canvas.getContext('2d');
  if (ctx) {
    let w = (canvas.width = innerWidth);
    let h = (canvas.height = innerHeight);
    const DPR = window.devicePixelRatio || 1;
    canvas.width = w * DPR;
    canvas.height = h * DPR;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const N = Math.max(25, Math.round((w * h) / 160000));
    const arr = [];

    function rand(a, b) {
      return Math.random() * (b - a) + a;
    }

    class P {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = rand(0, w);
        this.y = rand(0, h);
        this.r = rand(0.5, 1.8);
        this.vx = rand(-0.25, 0.25);
        this.vy = rand(-0.05, 0.05);
        this.life = rand(80, 260);
        this.age = 0;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy + Math.sin(this.age / 40) * 0.12;
        this.age++;
        if (this.age > this.life) this.reset();
        if (this.x < -50) this.x = w + 50;
        if (this.x > w + 50) this.x = -50;
        if (this.y < -50) this.y = h + 50;
        if (this.y > h + 50) this.y = -50;
      }
      draw() {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,32,48,${0.03 + this.r / 6})`;
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < N; i++) arr.push(new P());

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, 'rgba(0,0,0,0.06)');
      g.addColorStop(1, 'rgba(12,2,6,0.03)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < arr.length; i++) {
        arr[i].update();
        arr[i].draw();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);

    window.addEventListener('resize', () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      arr.length = 0;
      const newN = Math.max(25, Math.round((w * h) / 160000));
      for (let i = 0; i < newN; i++) arr.push(new P());
    });
  }
});
