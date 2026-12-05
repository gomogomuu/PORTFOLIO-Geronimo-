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
    githubUrl: 'https://github.com/gomogomuu/SAFEBITE',
    images: [
      {
        src: './images/projects/safebite/SAFEBITE1.jpg',
        alt: 'Layar scan makanan SafeBite dengan instruksi ambil foto',
        caption: '01 // Layar Scan Makanan & Deteksi Alergen'
      },
      {
        src: './images/projects/safebite/SAFEBITE2.jpg',
        alt: 'Hasil pemindaian menampilkan alergen terdeteksi dan skor keamanan',
        caption: '02 // Hasil Deteksi: Alergen & Skor Keamanan'
      },
      {
        src: './images/projects/safebite/SAFEBITE3.jpg',
        alt: 'Log inferensi YOLOv8 dan respons API /predict',
        caption: '03 // Log Inferensi YOLOv8 & API /predict'
      }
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
    githubUrl: 'https://github.com/gomogomuu/TapIN',
    images: [
      {
        src: './images/projects/tapin/TAPIN1.jpg',
        alt: 'Booth showcase TapIn di Binus (@tapin.binus)',
        caption: '01 // Booth Showcase @tapin.binus'
      },
      {
        src: './images/projects/tapin/TAPIN2.jpg',
        alt: 'Profil digital dengan tautan media sosial dan fitur Powered by TapIn',
        caption: '02 // Profil Digital & Social Links'
      },
      {
        src: './images/projects/tapin/TAPIN3.jpg',
        alt: 'Landing page TapIn dengan varian produk NFC',
        caption: '03 // Landing Page & Varian Produk NFC'
      },
      {
        src: './images/projects/tapin/TAPIN4.jpg',
        alt: 'Halaman login dan sign in aplikasi TapIn',
        caption: '04 // Halaman Login / Sign In'
      }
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
    githubUrl: 'https://github.com/gomogomuu/LockedINWeb',
    images: [
      {
        src: './images/projects/lockedin/LOCKEDIN1.jpg',
        alt: 'Dashboard kalender dan daftar tugas LockedIn Januari 2026',
        caption: '01 // Dashboard Kalender & Daftar Tugas (Januari 2026)'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN2.jpeg',
        alt: 'Detail tugas dengan Task Contribution Matrix dan live progress',
        caption: '02 // Detail Tugas & Matriks Kontribusi Tim'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN3.jpg',
        alt: 'Matriks kontribusi tugas dengan fitur takeover dan verifikasi',
        caption: '03 // Matriks Kontribusi & Takeover Tugas'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN4.jpg',
        alt: 'Live progress tracking dan status verifikasi file',
        caption: '04 // Live Progress Tracking & Verifikasi File'
      }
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
    githubUrl: 'https://github.com/gomogomuu/desktop-calendar-widget',
    images: [
      {
        src: './images/projects/widget/DC1.jpg',
        alt: 'Overlay kalender transparan di desktop Windows',
        caption: '01 // Tampilan Overlay Transparan di Desktop Windows'
      }
    ]
  },
  {
    id: 'Upcoming project',
    hidden: true,
    year: '2027',
    tag: '-',
    title: 'Upcoming Project',
    summary: 'soon',
    problem: '',
    solution: '',
    stack: [''],
    metric: '',
    githubUrl: 'https://github.com/gomogomuu',
    images: [
      { src: './images/projects/mphpoker-1.jpg', caption: '01 // Session Timer & Leaderboard Statistik' }
    ]
  }
];
