// DATA: SECTION 2 PROJECTS
const projectsData = [
  {
    id: 'wcommerces',
    year: 'December 2026',
    tag: 'CLOUD INFRASTRUCTURE • DOCKER + AZURE',
    title: 'WCOMMERCES CLOUD',
    summary: 'Containerized web deployment and serverless infrastructure using Docker, Azure Container Registry (ACR), Azure App Service, and Azure Functions.',
    problem: 'A pre-built web application needed a reliable containerized deployment pipeline and seamless integration with serverless compute and cloud storage without configuration conflicts.',
    solution: 'Containerized the application with Docker and managed image builds and pushes through Azure Container Registry (ACR) for deployment on Azure App Service. Provisioned Azure Functions, Azure Blob Storage, cloud database instances, and production environment bindings to resolve container startup issues and cross-service HTTP errors.',
    stack: ['Docker', 'Microsoft Azure', 'Azure Container Registry', 'Azure App Service', 'Azure Functions', 'Azure Blob Storage'],
    metric: 'Production Container & Serverless Deployment',
    githubUrl: 'https://github.com/gomogomuu/WcommerceS',
    images: [
      {
        src: './images/projects/wcommerces/WCOMMERCES1.png',
        alt: 'WcommerceS storefront page with product search and category filters',
        caption: '01 // WcommerceS Storefront & Category Filters'
      },
      {
        src: './images/projects/wcommerces/WCOMMERCES2.png',
        alt: 'WcommerceS Seller Dashboard for managing products and incoming orders',
        caption: '02 // Seller Dashboard — Product & Order Management'
      }
    ]
  },
  {
    id: 'safebite',
    year: '2025 – 2026',
    tag: 'COMPUTER VISION • YOLOv8 + IoT',
    title: 'SAFEBITE AI',
    role: '1st Author & Lead ML/IoT Engineer',
    summary: 'Real-time food allergen detection and nutrition computation system (Mifflin-St Jeor) powered by YOLOv8 (>80% mAP) and IoT hardware integration.',
    problem: 'Individuals with food allergies struggle to verify hidden ingredients and estimate caloric/macronutrient intake quickly when dining out.',
    solution: 'Developed an end-to-end computer vision pipeline using YOLOv8 and a custom Roboflow dataset (>80% mAP on validation sets), optimized image preprocessing and inference workflows for IoT hardware modules, and implemented an automated caloric and macronutrient computation engine based on the Mifflin-St Jeor equation.',
    stack: ['Python', 'YOLOv8', 'Roboflow', 'IoT Integration', 'Computer Vision'],
    metric: 'Accepted Research Paper • 86.68% Val / 81.03% Test mAP@50 • <10ms Inference',
    githubUrl: 'https://github.com/gomogomuu/SAFEBITE',
    paperUrl: './assets/SafeBite_Research_Paper.pdf',
    images: [
      {
        src: './images/projects/safebite/SAFEBITE1.jpg',
        alt: 'SafeBite food scan screen with photo capture instructions',
        caption: '01 // Food Scan & Allergen Detection Screen'
      },
      {
        src: './images/projects/safebite/SAFEBITE2.jpg',
        alt: 'Scan results displaying detected allergens and safety score',
        caption: '02 // Detection Results: Allergens & Safety Score'
      },
      {
        src: './images/projects/safebite/SAFEBITE3.jpg',
        alt: 'YOLOv8 inference logs and /predict API response',
        caption: '03 // YOLOv8 Inference Logs & /predict API'
      },
      {
        src: './images/projects/safebite/SAFEBITE_PAPER.jpg',
        alt: 'SafeBite accepted research paper — 1st Author Geronimo Cesario',
        caption: '04 // Accepted Research Paper — 1st Author'
      }
    ]
  },
  {
    id: 'tapin',
    year: '2026',
    tag: 'PRODUCTION • NETLIFY',
    title: 'TAPIN NFC',
    summary: 'Web platform connecting physical NFC products (keychains & review cards) to tokenized digital profile pages.',
    problem: 'Conventional business cards and pet/SME identity tags are static and difficult to update once printed.',
    solution: 'Built a lightweight HTML/CSS/JS web app deployed on Netlify to resolve NFC token IDs instantaneously into business profiles (such as Mi Tiluan) or pet ID pages.',
    stack: ['JavaScript', 'HTML5/CSS3', 'NFC NDEF', 'Netlify CI/CD'],
    metric: 'Live Production Deployment (<100ms Load)',
    githubUrl: 'https://github.com/gomogomuu/TapIN',
    images: [
      {
        src: './images/projects/tapin/TAPIN1.jpg',
        alt: 'TapIn booth showcase at BINUS (@tapin.binus)',
        caption: '01 // Booth Showcase @tapin.binus'
      },
      {
        src: './images/projects/tapin/TAPIN2.jpg',
        alt: 'Digital profile with social media links and Powered by TapIn badge',
        caption: '02 // Digital Profile & Social Links'
      },
      {
        src: './images/projects/tapin/TAPIN3.jpg',
        alt: 'TapIn landing page showcasing NFC product variants',
        caption: '03 // Landing Page & NFC Product Variants'
      },
      {
        src: './images/projects/tapin/TAPIN4.jpg',
        alt: 'TapIn login and sign-in page',
        caption: '04 // Login / Sign-In Page'
      }
    ]
  },
  {
    id: 'lockedin',
    year: 'June 2026',
    tag: 'FULL-STACK • REACT + SUPABASE',
    title: 'LOCKEDIN APP',
    summary: 'Collaborative task-management and team accountability web platform backed by React, Supabase, and PostgreSQL with real-time state sync.',
    problem: 'Teams and students need a fast collaborative deadline and accountability tracker with role-based access control and zero bloatware.',
    solution: 'Built a full-stack web application with React + Vite (Vercel) backed by PostgreSQL on Supabase, implementing authentication, role-based authorization, real-time state synchronization, relational database models, and RESTful data flows for automated task assignments.',
    stack: ['React', 'Supabase', 'PostgreSQL', 'REST API', 'Vercel'],
    metric: 'Real-Time Collaborative MVP Deployed',
    githubUrl: 'https://github.com/gomogomuu/LockedINWeb',
    images: [
      {
        src: './images/projects/lockedin/LOCKEDIN1.jpg',
        alt: 'LockedIn calendar dashboard and task list (January 2026)',
        caption: '01 // Calendar Dashboard & Task List (January 2026)'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN2.jpeg',
        alt: 'Task detail view with Task Contribution Matrix and live progress',
        caption: '02 // Task Details & Team Contribution Matrix'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN3.jpg',
        alt: 'Task contribution matrix with takeover and verification features',
        caption: '03 // Contribution Matrix & Task Takeover'
      },
      {
        src: './images/projects/lockedin/LOCKEDIN4.jpg',
        alt: 'Live progress tracking and file verification status',
        caption: '04 // Live Progress Tracking & File Verification'
      }
    ]
  },
  {
    id: 'widget',
    year: '2026',
    tag: 'DESKTOP APP • ELECTRON',
    title: 'DESKTOP WIDGET',
    summary: 'Frameless, transparent desktop calendar and reminder widget built for low-overhead daily productivity.',
    problem: 'Standard calendar applications consume too much screen space and RAM while coding or multitasking.',
    solution: 'Built a lightweight desktop application using Electron and Node.js with a transparent window that blends seamlessly with the desktop wallpaper.',
    stack: ['Electron', 'Node.js', 'JavaScript', 'CSS Glassmorphism'],
    metric: 'Low-Overhead Frameless Overlay',
    githubUrl: 'https://github.com/gomogomuu/desktop-calendar-widget',
    images: [
      {
        src: './images/projects/widget/DC1.jpg',
        alt: 'Transparent calendar overlay on Windows desktop',
        caption: '01 // Transparent Desktop Overlay on Windows'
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
      { src: './images/projects/mphpoker-1.jpg', caption: '01 // Session Timer & Stats Leaderboard' }
    ]
  }
];
