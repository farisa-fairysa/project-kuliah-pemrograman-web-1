/* =====================================================================
   CONFIG: EDIT DATA KAMU DI SINI
   Gambar: isi "image" dengan path file (mis. "img/karya1.jpg") atau URL.
   Jika dikosongkan (""), placeholder gradasi dibuat otomatis.
   ===================================================================== */
const CONFIG = {
  // 👉 [NAMA]
  name: "FARISA NURIA TRISNAWATI",
  // 👉 [FOTO PROFIL] taruh file di folder "image", nama harus sama persis
  photo: "image/pink me 3.jpg",
  // 👉 [EMAIL]
  email: "rfairysa@gmail.com",
  roles: ["Web Developer", "Illustrator", "Digital Artist", "UI Designer"],

  // 👉 [LINK MEDIA SOSIAL] ganti "username" dengan username kamu
  socials: [
    { label: "GitHub",    icon: "bi-github",    url: "https://github.com/username" },
    { label: "Pinterest", icon: "bi-pinterest", url: "https://pinterest.com/username" },
    { label: "Email",     icon: "bi-envelope-fill", url: "" },   // biarkan kosong, otomatis memakai email di atas
    { label: "Instagram", icon: "bi-instagram", url: "https://instagram.com/username" },
    { label: "LinkedIn",  icon: "bi-linkedin",  url: "https://linkedin.com/in/username" }
  ],

  skills: [
    {
      title: "Coding Skills", icon: "bi-code-slash",
      bars: [["HTML", 90], ["CSS", 85], ["JavaScript", 75], ["Bootstrap", 85], ["Flutter", 70], ["Git", 70]],
      badges: ["GitHub", "VS Code", "Responsive Web", "REST API"]
    },
    {
      title: "Art & Design Skills", icon: "bi-palette",
      bars: [["Digital Illustration", 90], ["Sketching", 85], ["UI Design", 75], ["Character Design", 80], ["Color Theory", 78]],
      badges: ["ibisPaint X", "Pinterest"]
    }
  ],

  // 👉 [PROYEK CODING] image = screenshot proyek, github = link repository
  projects: [
    { title: "Aplikasi To-Do List", desc: "Aplikasi mobile untuk mencatat dan mengelola tugas harian.", tech: ["Flutter", "Dart"], image: "", github: "https://github.com/username/todo-list-flutter" },
    { title: "Website Apotek", desc: "Website apotek untuk menampilkan informasi dan produk obat.", tech: ["HTML", "CSS", "JavaScript"], image: "", github: "https://github.com/username/website-apotek" },
    { title: "Tugas Kuliah", desc: "Kumpulan proyek dan latihan dari perkuliahan.", tech: ["Coding"], image: "", github: "https://github.com/username/tugas-kuliah" }
  ],

  // 👉 [KARYA DESAIN] image = hasil export ibisPaint, pinterest = link pin
  artworks: [
    { title: "Desain 1", media: "ibisPaint X", image: "image/karya1.jpg", pinterest: "https://pinterest.com/username/" },
    { title: "Desain 2", media: "ibisPaint X", image: "image/karya2.jpg", pinterest: "https://pinterest.com/username/" },
    { title: "Desain 3", media: "ibisPaint X", image: "image/karya3.jpg", pinterest: "https://pinterest.com/username/" }
  ]
};

/* ========== PEMBUAT PLACEHOLDER GAMBAR (SVG) ========== */
function placeholder(label, i, w = 800, h = 600) {
  const colors = [["#a2d2ff", "#ffc8dd"], ["#bde0fe", "#ffafcc"], ["#cdb4db", "#a2d2ff"]];
  const [a, b] = colors[i % colors.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="${w * .78}" cy="${h * .24}" r="${h * .13}" fill="#fff" opacity=".7"/>
    <path d="M0 ${h * .8} Q ${w * .25} ${h * .55} ${w * .5} ${h * .76} T ${w} ${h * .7} V ${h} H0Z" fill="#fff" opacity=".5"/>
    <text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="${w * .06}" font-weight="bold" fill="#2e3a55">${label}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* Mencegah teks dari CONFIG merusak HTML */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Jika file gambar tidak ditemukan, tampilkan placeholder berisi peringatan */
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG" || img.dataset.failed) return;
  img.dataset.failed = "1";
  console.warn("Gambar tidak ditemukan:", img.getAttribute("src"));
  img.src = placeholder("Gambar tidak ditemukan", 1);
}, true);

/* ========== ISI NAMA, FOTO, TAHUN ========== */
document.querySelectorAll("[data-name]").forEach(el => el.textContent = CONFIG.name);
document.querySelectorAll("[data-photo]").forEach(img => img.src = CONFIG.photo || placeholder("Foto Kamu", 1, 600, 750));
document.getElementById("year").textContent = new Date().getFullYear();

/* ========== IKON MEDIA SOSIAL ========== */
const socialHTML = CONFIG.socials.map(s => {
  const isMail = s.label === "Email";
  const url = isMail ? `mailto:${CONFIG.email}` : s.url;
  return `<a class="social" href="${esc(url)}" ${isMail ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(s.label)}" title="${esc(s.label)}"><i class="bi ${s.icon}"></i></a>`;
}).join("");
document.querySelectorAll("[data-socials]").forEach(el => el.innerHTML = socialHTML);

if (document.getElementById("skillsRow")) {
  /* ========== SKILLS ========== */
  document.getElementById("skillsRow").innerHTML = CONFIG.skills.map((g, i) => `
    <div class="col-lg-6" data-aos="fade-up" data-aos-delay="${i * 150}">
      <div class="glass hover-lift p-4 p-md-5 h-100 skill-card">
        <div class="d-flex align-items-center gap-3 mb-4">
          <div class="icon-box"><i class="bi ${g.icon}"></i></div><h3 class="h4 fw-semibold mb-0">${esc(g.title)}</h3>
        </div>
        ${g.bars.map(([n, v]) => `
          <div class="mb-3">
            <div class="d-flex justify-content-between small fw-medium mb-1"><span>${esc(n)}</span><span>${v}%</span></div>
            <div class="progress" role="progressbar" aria-label="${esc(n)}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" data-width="${v}"></div></div>
          </div>`).join("")}
        <div class="mt-4">${g.badges.map(b => `<span class="skill-badge">${esc(b)}</span>`).join("")}</div>
      </div>
    </div>`).join("");

  /* Progress bar terisi saat kartu terlihat di layar */
  const skillObserver = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll(".progress-bar").forEach(b => b.style.width = b.dataset.width + "%");
    skillObserver.unobserve(e.target);
  }), { threshold: .25 });
  document.querySelectorAll(".skill-card").forEach(c => skillObserver.observe(c));
}

if (document.getElementById("portfolioRow")) {
  /* ========== KARTU PORTFOLIO ========== */
  const codingCards = CONFIG.projects.map((p, i) => `
    <div class="col-md-6 col-lg-4 portfolio-item" data-category="coding">
      <div class="h-100" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
        <article class="project-card glass hover-lift">
          <div class="thumb"><img src="${esc(p.image || placeholder("&lt;/&gt; Coding", i))}" alt="Thumbnail ${esc(p.title)}"></div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <h3 class="h5 fw-semibold">${esc(p.title)}</h3>
            <p class="small" style="color:var(--muted)">${esc(p.desc)}</p>
            <div class="d-flex flex-wrap gap-2 mb-3">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <a href="${esc(p.github)}" target="_blank" rel="noopener" class="btn btn-gradient btn-sm mt-auto"><i class="bi bi-github me-2"></i>Link GitHub</a>
          </div>
        </article>
      </div>
    </div>`);

  const artCards = CONFIG.artworks.map((a, i) => `
    <div class="col-md-6 col-lg-4 portfolio-item" data-category="art">
      <div class="h-100" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
        <article class="project-card glass hover-lift">
          <button type="button" class="thumb art-zoom" data-index="${i}" aria-label="Perbesar ${esc(a.title)}">
            <img src="${esc(a.image || placeholder("Ilustrasi " + (i + 1), i + 1))}" alt="${esc(a.title)}">
            <span class="zoom-overlay"><i class="bi bi-zoom-in"></i></span>
          </button>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <h3 class="h5 fw-semibold">${esc(a.title)}</h3>
            <p class="small" style="color:var(--muted)"><i class="bi bi-brush me-1"></i>${esc(a.media)}</p>
            <a href="${esc(a.pinterest)}" target="_blank" rel="noopener" class="btn btn-soft btn-sm mt-auto"><i class="bi bi-pinterest me-2"></i>Link Pinterest</a>
          </div>
        </article>
      </div>
    </div>`);

  document.getElementById("portfolioRow").innerHTML = [...codingCards, ...artCards].join("");

  /* ========== FILTER KATEGORI ========== */
  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    document.querySelectorAll(".portfolio-item").forEach(item => {
      const show = btn.dataset.filter === "all" || item.dataset.category === btn.dataset.filter;
      item.classList.toggle("d-none", !show);
      item.classList.remove("show-anim");
      if (show) { void item.offsetWidth; item.classList.add("show-anim"); } // ulangi animasi
    });
    if (window.AOS) AOS.refresh();
  }));

  /* ========== LIGHTBOX ========== */
  document.querySelectorAll(".art-zoom").forEach(btn => btn.addEventListener("click", () => {
    const art = CONFIG.artworks[btn.dataset.index];
    const img = document.getElementById("modalImage");
    img.src = btn.querySelector("img").src;
    img.alt = art.title;
    document.getElementById("modalTitle").textContent = art.title;
    document.getElementById("modalMedia").textContent = "Media: " + art.media;
    document.getElementById("modalLink").href = art.pinterest;
    bootstrap.Modal.getOrCreateInstance(document.getElementById("artModal")).show();
  }));
}

if (document.getElementById("typing")) {
  /* ========== EFEK MENGETIK ========== */
  const typingEl = document.getElementById("typing");
  let roleIndex = 0, charIndex = 0, deleting = false;
  function type() {
    const word = CONFIG.roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typingEl.textContent = word.slice(0, charIndex);
    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1600; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % CONFIG.roles.length; delay = 350; }
    setTimeout(type, delay);
  }
  type();
}

/* ========== NAVBAR & TOMBOL KE ATAS ========== */
const nav = document.getElementById("mainNav");
const toTop = document.getElementById("toTop");
function onScroll() {
  nav.classList.toggle("scrolled", window.scrollY > 30);
  toTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Tutup menu hamburger setelah link diklik */
document.querySelectorAll("#navMenu .nav-link").forEach(link => link.addEventListener("click", () => {
  const menu = document.getElementById("navMenu");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

if (document.getElementById("contactForm")) {
  /* ========== VALIDASI FORM KONTAK ========== */
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("formStatus");
  const rules = {
    name:    v => v.length >= 3,
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    message: v => v.length >= 10
  };
  function validate(id) {
    const field = document.getElementById(id);
    const ok = rules[id](field.value.trim());
    field.classList.toggle("is-valid", ok);
    field.classList.toggle("is-invalid", !ok);
    field.setAttribute("aria-invalid", !ok);
    return ok;
  }
  Object.keys(rules).forEach(id => document.getElementById(id).addEventListener("input", () => {
    statusBox.classList.add("d-none");
    validate(id);
  }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const results = Object.keys(rules).map(validate);   // periksa semua kolom
    if (results.includes(false)) { form.querySelector(".is-invalid").focus(); return; }

    /* Tanpa server: membuka aplikasi email pengunjung.
       Untuk kirim langsung, ganti bagian ini dengan Formspree / EmailJS. */
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const message = form.elements["message"].value.trim();
    const subject = encodeURIComponent("Pesan Portofolio dari " + name);
    const body = encodeURIComponent(`${message}\n\nDari: ${name} (${email})`);
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    statusBox.textContent = "Aplikasi email akan dibuka. Tekan kirim di sana untuk menyelesaikan pesan.";
    statusBox.classList.remove("d-none");
  });
}

/* ========== INISIALISASI AOS ========== */
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });
