// DATA: SECTION 2 PROJECTS
const projectsData = [
  {
    id: 'safebite',
    year: '2025 – 2026',
    tag: 'COMPUTER VISION • YOLOv8 + IoT',
    title: 'SAFEBITE AI',
    summary: 'Sistem pemantauan nutrisi makanan dan deteksi alergen otomatis menggunakan YOLOv8 dan integrasi sensor IoT.',
    problem: 'Penderita alergi makanan kesulitan memverifikasi kandungan bahan tersembunyi secara cepat saat makan di luar.',
    solution: 'Melatih model deteksi objek YOLOv8 untuk mengenali komposisi makanan secara visual, dipadukan dengan modul IoT dan sistem peringatan alergen real-time.',
    stack: ['Python', 'YOLOv8', 'IoT Integration', 'Computer Vision', 'Research Paper'],
    metric: 'A1 Research Poster & Full Draft Completed'
  },
  {
    id: 'tapin',
    year: '2026',
    tag: 'PRODUCTION • NETLIFY',
    title: 'TAPIN NFC',
    summary: 'Platform web yang menghubungkan produk fisik NFC (keychain & review card) ke halaman profil digital bertoken.',
    problem: 'Kartu nama konvensional dan tag identitas hewan/UMKM tidak dinamis dan sulit diperbarui informasinya.',
    solution: 'Membangun web app ringan berbasis HTML/CSS/JS yang di-deploy di Netlify untuk me-resolve ID token NFC secara instan ke profil bisnis (seperti Mi Tiluan) maupun pet ID.',
    stack: ['JavaScript', 'HTML5/CSS3', 'NFC NDEF', 'Netlify CI/CD'],
    metric: 'Live Production Deployment (<100ms Load)'
  },
  {
    id: 'lockedin',
    year: '2026',
    tag: 'FULL-STACK • REACT + SUPABASE',
    title: 'LOCKEDIN APP',
    summary: 'Aplikasi web manajemen tugas mahasiswa full-stack dengan autentikasi aman dan sinkronisasi database cloud.',
    problem: 'Mahasiswa membutuhkan pelacak tenggat kuliah yang cepat tanpa bloatware dan mendukung penyimpanan cloud persisten.',
    solution: 'Mengembangkan frontend SPA dengan React + Vite (Vercel) yang terhubung ke backend Node.js dan PostgreSQL di Supabase.',
    stack: ['React', 'Vite', 'Node.js', 'PostgreSQL', 'Supabase', 'Vercel'],
    metric: 'Full-Stack Cloud Deployed'
  },
  {
    id: 'widget',
    year: '2026',
    tag: 'DESKTOP APP • ELECTRON',
    title: 'DESKTOP WIDGET',
    summary: 'Widget kalender dan pengingat desktop transparan tanpa bingkai (frameless) untuk produktivitas harian.',
    problem: 'Aplikasi kalender standar memakan terlalu banyak layar dan RAM saat sedang coding atau multitasking.',
    solution: 'Membangun aplikasi desktop ringan menggunakan Electron dan Node.js dengan jendela transparan yang menyatu dengan wallpaper.',
    stack: ['Electron', 'Node.js', 'JavaScript', 'CSS Glassmorphism'],
    metric: 'Low-Overhead Frameless Overlay'
  },
  {
    id: 'mphpoker',
    year: '2026',
    tag: 'DATA ANALYTICS • JS + SHEETS',
    title: 'MPH ANALYTICS',
    summary: 'Aplikasi web pencatat statistik sesi permainan dan kalkulasi otomatis berbasis integrasi Google Sheets.',
    problem: 'Pencatatan skor dan statistik sesi secara manual rawan kesalahan hitung dan sulit dianalisis trennya.',
    solution: 'Membuat antarmuka pencatatan cepat dengan LocalStorage fallback dan sinkronisasi otomatis ke Google Sheets API.',
    stack: ['JavaScript', 'Google Sheets API', 'LocalStorage', 'HTML/CSS'],
    metric: 'Automated Session Ledger'
  }
];

// DATA: SECTION 4 TIMELINE
const timelineData = [
  {
    year: '2024',
    subtitle: 'CS FOUNDATION',
    badge: 'YEAR 01 // BINUS UNIVERSITY',
    visualTitle: 'SYSTEMS & C/C++ CORE',
    visualCode: `#include <stdio.h>\n// Memory & Algorithmic Foundations\nint main() {\n  build_problem_solving_mindset();\n  return 0;\n}`,
    heading: '2024 — MEMBANGUN FONDASI ILMU KOMPUTER',
    body: 'Memulai studi S1 Computer Science di Binus University. Fokus menguasai logika pemrograman terstruktur menggunakan C/C++, manajemen memori dasar, serta pemahaman arsitektur sistem komputer.'
  },
  {
    year: '2025',
    subtitle: 'ALGO & RESEARCH',
    badge: 'YEAR 02 // ACADEMIC & AI',
    visualTitle: 'SAFEBITE RESEARCH & GRADE A',
    visualCode: `STATUS: COMPACT SEMESTER COMPLETE\n• Algorithm & Programming : GRADE A\n• Linear Algebra          : GRADE A\n• SafeBite Paper & Poster : DELIVERED`,
    heading: '2025 — PENINGKATAN AKADEMIK & RISET SAFEBITE',
    body: 'Membuktikan konsistensi teknis dengan meraih nilai A pada mata kuliah fundamental Algorithm & Programming dan Linear Algebra. Di saat bersamaan, merancang konsep deteksi alergen makanan SafeBite berbasis YOLOv8 & IoT lengkap dengan draf paper dan poster A1.'
  },
  {
    year: '2026',
    subtitle: 'SHIPPING PRODUCTS',
    badge: 'YEAR 03 // PRODUCTION ERA',
    visualTitle: '4+ DEPLOYED APPLICATIONS',
    visualCode: `$ git push origin main\n[✓] LockedIn  -> vercel.app (React + Supabase)\n[✓] TapIn     -> netlify.app (NFC Platform)\n[✓] StudySync -> Laravel PR #4 Merged`,
    heading: '2026 — EKSEKUSI PRODUK FULL-STACK & KOLABORASI',
    body: 'Beralih dari tugas kampus ke produk nyata yang digunakan orang lain. Meluncurkan LockedIn, platform NFC TapIn untuk UMKM (seperti Mi Tiluan), widget desktop Electron, serta berkontribusi dalam pengembangan aplikasi tim berbasis Laravel & Git workflow.'
  },
  {
    year: '2027',
    subtitle: 'INTERNSHIP READY',
    badge: 'NEXT // INDUSTRY IMPACT',
    visualTitle: 'TARGET: SWE / AI INTERNSHIP',
    visualCode: `{\n  "candidate": "Geronimo Cesario",\n  "readiness": "100% Production-Oriented",\n  "stack": ["React", "Node", "Go", "Laravel", "SQL"]\n}`,
    heading: '2027 — SIAP BERKONTRIBUSI DI INDUSTRI',
    body: 'Memasuki periode penempatan magang Semester 6–7 dengan portofolio sistem yang teruji, kemampuan debugging cepat, dan kesiapan beradaptasi di lingkungan engineering profesional.'
  }
];

// DATA: SECTION 5 SYSTEM DEEP-DIVE
const deepDiveData = [
  {
    id: 'tapin-arch',
    title: 'TapIn NFC Routing',
    desc: 'Resolusi URL bertoken & rendering profil dinamis tanpa reload berat.',
    url: 'tapin.netlify.app/p/MT001',
    uiHTML: `
      <div class="mx-auto max-w-md border border-borderActive bg-obsidian p-5">
        <div class="flex items-center justify-between border-b border-borderMuted pb-3">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center bg-terminal/20 font-mono text-xs font-bold text-terminal">MT</div>
            <div>
              <div class="font-display text-sm font-bold text-white">Mi Tiluan — F&B Partner</div>
              <div class="font-mono text-[11px] text-neutral-400">Token ID: MT001 • Verified NFC Tag</div>
            </div>
          </div>
          <span class="border border-terminal/40 bg-terminal/10 px-2 py-0.5 font-mono text-[10px] text-terminal">ACTIVE</span>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
          <div class="border border-borderMuted bg-charcoal p-2.5 text-neutral-200">1. Menu & Katalog</div>
          <div class="border border-borderMuted bg-charcoal p-2.5 text-neutral-200">2. Direct Review</div>
          <div class="col-span-2 border border-terminal/30 bg-terminal/5 p-2.5 text-center text-terminal">
            3. Instant Zero-App Browser Render
          </div>
        </div>
      </div>
    `,
    callouts: [
      { num: '1', title: 'Tokenized URL Lookup', text: 'Setiap tag NFC memetakan ID unik (misal MT001 / CHL002) ke payload profil secara instan.' },
      { num: '2', title: 'Zero-Friction UX', text: 'Pengguna tidak perlu mengunduh aplikasi tambahan; halaman terbuka langsung di browser ponsel.' },
      { num: '3', title: 'Edge Static Delivery', text: 'Di-deploy di Netlify CDN untuk latensi minimal saat pemindaian fisik di lapangan.' }
    ]
  },
  {
    id: 'lockedin-arch',
    title: 'LockedIn Auth & DB',
    desc: 'Manajemen state tugas dengan Supabase PostgreSQL & REST API.',
    url: 'lockedin-app.vercel.app/dashboard',
    uiHTML: `
      <div class="border border-borderActive bg-obsidian p-5 font-mono text-xs">
        <div class="mb-3 flex items-center justify-between border-b border-borderMuted pb-2">
          <span class="text-white font-semibold">TASK PIPELINE // POSTGRESQL</span>
          <span class="text-terminal">SYNCED</span>
        </div>
        <div class="space-y-2">
          <div class="flex items-center justify-between border border-borderMuted bg-charcoal p-2.5">
            <span class="text-neutral-200">[1] JWT Session Auth & User Isolation</span>
            <span class="text-terminal">200 OK</span>
          </div>
          <div class="flex items-center justify-between border border-borderMuted bg-charcoal p-2.5">
            <span class="text-neutral-200">[2] Optimistic UI State Update (React)</span>
            <span class="text-terminal">14ms</span>
          </div>
          <div class="flex items-center justify-between border border-borderMuted bg-charcoal p-2.5">
            <span class="text-neutral-200">[3] Relational Deadline Indexing</span>
            <span class="text-terminal">INDEXED</span>
          </div>
        </div>
      </div>
    `,
    callouts: [
      { num: '1', title: 'Supabase Auth & RLS', text: 'Isolasi data tiap mahasiswa menggunakan autentikasi terkelola dan kebijakan akses database.' },
      { num: '2', title: 'React + Vite Client', text: 'Pembaruan status tugas terasa instan berkat manajemen state lokal yang tersinkronisasi.' },
      { num: '3', title: 'Relational Schema', text: 'Struktur tabel PostgreSQL yang ternormalisasi untuk kategori mata kuliah dan prioritas.' }
    ]
  },
  {
    id: 'safebite-arch',
    title: 'SafeBite YOLOv8 Pipeline',
    desc: 'Inferensi deteksi makanan & pemetaan peringatan alergen.',
    url: 'safebite.research/inference-engine',
    uiHTML: `
      <div class="border border-borderActive bg-obsidian p-5 font-mono text-xs">
        <div class="mb-3 flex items-center justify-between border-b border-borderMuted pb-2">
          <span class="text-white font-semibold">YOLOv8 OBJECT DETECTION STREAM</span>
          <span class="text-terminal">CONFIDENCE: 94.2%</span>
        </div>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div class="border border-borderMuted bg-charcoal p-3">
            <div class="text-terminal font-bold">[1] FRAME CAPTURE</div>
            <div class="mt-1 text-neutral-400">IoT Camera Input Stream</div>
          </div>
          <div class="border border-borderMuted bg-charcoal p-3">
            <div class="text-terminal font-bold">[2] YOLOv8 INFERENCE</div>
            <div class="mt-1 text-neutral-400">Bounding Box & Class ID</div>
          </div>
          <div class="border border-red-500/40 bg-red-500/10 p-3">
            <div class="text-red-400 font-bold">[3] ALLERGEN ALERT</div>
            <div class="mt-1 text-neutral-300">Peanut / Dairy Flagged</div>
          </div>
        </div>
      </div>
    `,
    callouts: [
      { num: '1', title: 'IoT Visual Capture', text: 'Integrasi modul kamera untuk menangkap citra hidangan secara real-time sebelum dikonsumsi.' },
      { num: '2', title: 'YOLOv8 Classification', text: 'Identifikasi komponen bahan makanan dengan latensi rendah dan akurasi terukur.' },
      { num: '3', title: 'Allergen Rule Mapping', text: 'Mencocokkan hasil deteksi dengan profil alergi pengguna untuk memberi peringatan dini.' }
    ]
  }
];

// RENDER PROJECTS
const carousel = document.getElementById('projects-carousel');
projectsData.forEach((proj, idx) => {
  const card = document.createElement('div');
  card.className = 'min-w-[290px] sm:min-w-[330px] flex-1 snap-start border border-borderMuted bg-charcoal p-5 flex flex-col justify-between hover:border-borderActive transition-all cursor-pointer group';
  card.onclick = () => openProjectModal(idx);
  card.innerHTML = `
    <div>
      <div class="flex items-center justify-between font-mono text-[11px]">
        <span class="text-neutral-500">${proj.year}</span>
        <span class="text-terminal font-semibold">${proj.tag}</span>
      </div>
      <h3 class="mt-3 font-display text-xl font-bold uppercase text-white group-hover:text-terminal transition-colors">
        ${proj.title}
      </h3>
      <div class="mt-4 border border-borderMuted bg-obsidian p-4">
        <p class="text-xs leading-relaxed text-neutral-300">${proj.summary}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${proj.stack.slice(0, 3).map(s => `<span class="border border-borderMuted bg-charcoal px-2 py-0.5 font-mono text-[10px] text-neutral-400">${s}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="mt-5 border-t border-borderMuted pt-3 flex items-center justify-between font-mono text-[11px] text-neutral-400 group-hover:text-white">
      <span>↗ KLIK UNTUK LIHAT DETAIL</span>
      <span>0${idx + 1}</span>
    </div>
  `;
  carousel.appendChild(card);
});

function scrollProjects(direction) {
  carousel.scrollBy({ left: direction * 350, behavior: 'smooth' });
}

function openProjectModal(index) {
  const p = projectsData[index];
  document.getElementById('project-modal-content').innerHTML = `
    <span class="font-mono text-xs uppercase tracking-widest text-terminal">${p.tag} // ${p.year}</span>
    <h3 class="mt-1 font-display text-2xl font-bold uppercase text-white">${p.title}</h3>
    <div class="mt-5 space-y-4 text-sm">
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">THE PROBLEM</div>
        <p class="mt-1 text-neutral-300">${p.problem}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">ENGINEERING SOLUTION</div>
        <p class="mt-1 text-neutral-300">${p.solution}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">VERIFIED OUTCOME</div>
        <p class="mt-1 font-mono text-xs text-terminal">${p.metric}</p>
      </div>
      <div>
        <div class="font-mono text-xs uppercase text-neutral-500">TECH STACK</div>
        <div class="mt-2 flex flex-wrap gap-2">
          ${p.stack.map(s => `<span class="border border-borderActive bg-obsidian px-2.5 py-1 font-mono text-xs text-white">${s}</span>`).join('')}
        </div>
      </div>
    </div>
    <div class="mt-6 border-t border-borderMuted pt-4 flex justify-end">
      <a href="https://github.com/gomogomuu" target="_blank" rel="noopener noreferrer"
         class="bg-white px-4 py-2 font-mono text-xs font-bold uppercase text-obsidian hover:bg-neutral-200">
        EXPLORE ON GITHUB ↗
      </a>
    </div>
  `;
  openModal('project-modal');
}

// RENDER TIMELINE
let activeTimeline = 1;
function renderTimeline() {
  const tabsEl = document.getElementById('timeline-tabs');
  tabsEl.innerHTML = timelineData.map((item, idx) => `
    <button onclick="setTimeline(${idx})"
            class="min-w-[140px] lg:min-w-0 text-left border px-4 py-3 transition-all ${idx === activeTimeline ? 'border-white bg-charcoal text-white' : 'border-borderMuted bg-obsidian/50 text-neutral-500 hover:border-borderActive hover:text-neutral-300'}">
      <div class="font-mono text-lg font-bold">${item.year}</div>
      <div class="font-mono text-[10px] tracking-wider uppercase">${item.subtitle}</div>
    </button>
  `).join('');

  const current = timelineData[activeTimeline];
  document.getElementById('timeline-visual').innerHTML = `
    <div class="flex items-center justify-between border-b border-borderMuted pb-3 font-mono text-xs">
      <span class="text-terminal">${current.badge}</span>
      <span class="text-neutral-500">LOG_${current.year}.SH</span>
    </div>
    <pre class="my-auto overflow-x-auto font-mono text-xs leading-relaxed text-neutral-200 bg-obsidian p-4 border border-borderMuted">${current.visualCode}</pre>
    <div class="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
      STATUS: <span class="text-white">${current.visualTitle}</span>
    </div>
  `;

  document.getElementById('timeline-narrative').innerHTML = `
    <div>
      <span class="font-mono text-[11px] uppercase tracking-widest text-neutral-500">THE STORY</span>
      <h3 class="mt-3 font-display text-xl font-bold uppercase leading-snug text-white">
        ${current.heading}
      </h3>
      <p class="mt-4 text-sm leading-relaxed text-neutral-400">
        ${current.body}
      </p>
    </div>
    <div class="mt-6 border-t border-borderMuted pt-3 font-mono text-xs text-terminal">
      ✓ Verified Milestone (${current.year})
    </div>
  `;
}

function setTimeline(idx) {
  activeTimeline = idx;
  renderTimeline();
}

// RENDER DEEP DIVE
let activeDeepDive = 0;
function renderDeepDive() {
  const tabsEl = document.getElementById('deepdive-tabs');
  tabsEl.innerHTML = deepDiveData.map((item, idx) => `
    <button onclick="setDeepDive(${idx})"
            class="text-left border p-4 transition-all ${idx === activeDeepDive ? 'border-white bg-charcoal' : 'border-borderMuted bg-obsidian/50 hover:border-borderActive'}">
      <div class="flex items-center justify-between">
        <span class="font-display text-sm font-bold ${idx === activeDeepDive ? 'text-white' : 'text-neutral-300'}">${item.title}</span>
        <span class="font-mono text-xs ${idx === activeDeepDive ? 'text-terminal' : 'text-neutral-600'}">0${idx + 1}</span>
      </div>
      <p class="mt-1.5 text-xs leading-relaxed text-neutral-400">${item.desc}</p>
    </button>
  `).join('');

  const current = deepDiveData[activeDeepDive];
  document.getElementById('browser-url').textContent = current.url;
  document.getElementById('browser-canvas').innerHTML = current.uiHTML;
  document.getElementById('browser-callouts').innerHTML = current.callouts.map(c => `
    <div class="border border-borderMuted bg-charcoal/60 p-4">
      <div class="flex items-center gap-2">
        <span class="flex h-5 w-5 items-center justify-center rounded-full bg-terminal font-mono text-[11px] font-bold text-obsidian">${c.num}</span>
        <span class="font-display text-xs font-bold text-white">${c.title}</span>
      </div>
      <p class="mt-2 text-xs leading-relaxed text-neutral-400">${c.text}</p>
    </div>
  `).join('');
}

function setDeepDive(idx) {
  activeDeepDive = idx;
  renderDeepDive();
}

// MODAL & UTILITY CONTROLS
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.classList.add('flex');
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add('hidden');
  el.classList.remove('flex');
}

function copyEmail() {
  navigator.clipboard.writeText('geronimocesario1@gmail.com');
  const btn = document.getElementById('copy-email-btn');
  btn.textContent = 'COPIED ✓';
  btn.classList.add('border-terminal', 'text-terminal');
  setTimeout(() => {
    btn.textContent = 'COPY EMAIL';
    btn.classList.remove('border-terminal', 'text-terminal');
  }, 2000);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('project-modal');
    closeModal('cv-modal');
  }
});

// INITIALIZE
renderTimeline();
renderDeepDive();