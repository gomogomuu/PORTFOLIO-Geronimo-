// DATA: SECTION 5 SYSTEM DEEP-DIVE
const deepDiveData = [
  {
    id: 'tapin-arch',
    title: 'TapIn NFC Routing',
    desc: 'Resolusi URL bertoken & rendering profil dinamis tanpa reload berat.',
    url: 'tapin.netlify.app/p/MT001',
    uiHTML: `
      <div class="mx-auto max-w-md border border-borderActive bg-obsidian p-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-borderMuted pb-3">
          <div class="flex min-w-0 items-center gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center bg-terminal/20 font-mono text-xs font-bold text-terminal">MT</div>
            <div class="min-w-0 break-words">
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
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-borderMuted pb-2">
          <span class="min-w-0 break-words text-white font-semibold">TASK PIPELINE // POSTGRESQL</span>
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
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-borderMuted pb-2">
          <span class="min-w-0 break-words text-white font-semibold">YOLOv8 OBJECT DETECTION STREAM</span>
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
