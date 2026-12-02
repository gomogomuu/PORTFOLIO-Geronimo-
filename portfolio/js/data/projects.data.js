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
    metric: 'A1 Research Poster & Full Draft Completed',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/safebite-1.jpg', caption: '01 // Deteksi Objek Makanan & Bounding Box YOLOv8' },
      { src: './images/projects/safebite-2.jpg', caption: '02 // Dashboard Pemantauan Nutrisi & Peringatan Alergen' }
    ]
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
    metric: 'Live Production Deployment (<100ms Load)',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/tapin-1.jpg', caption: '01 // Tampilan Profil Digital Tokenized (MT001)' }
    ]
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
    metric: 'Full-Stack Cloud Deployed',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/lockedin-1.jpg', caption: '01 // Dashboard Manajemen Tugas & Tenggat Kuliah' }
    ]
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
    metric: 'Low-Overhead Frameless Overlay',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/widget-1.jpg', caption: '01 // Tampilan Overlay Transparan di Desktop Windows' }
    ]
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
    metric: 'Automated Session Ledger',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/mphpoker-1.jpg', caption: '01 // Session Timer & Leaderboard Statistik' }
    ]
  }
];
