type ProjectCategory = "Web & Mobile" | "AI & Vision" | "UI/UX & Product" | "Infrastructure" | "Cybersecurity";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  scope: string;
  summary: string;
  highlights: string[];
  metrics?: string[];
  languages: string[];
  stack: string[];
  repoUrl?: string;
  repoKind?: "organization" | "restricted";
  liveUrl?: string;
  caseStudyUrl?: string;
  previewUrl?: string;
  image?: string;
  imageAlt?: string;
  imageAspect?: "landscape" | "portrait";
  featured: boolean;
  cardSummary: string;
  collaboration?: "Team" | "Individual";
  coursework?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Work" | "Organization";
  bullets: string[];
  details: string[];
}

export interface AchievementItem {
  evidenceId: "paradoks-mesuji" | "farmasight" | "adapter" | "english-learning" | "cekdulu" | "sentra" | "chelution-pkm" | "narasi";
  title: string;
  category: "Competition" | "Publication" | "Research" | "Campus funding";
  date: string;
  description: string;
  status?: string;
  distinction?: string;
  organizer?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Ibra Khalid Londang",
  shortName: "Ibra Khalid",
  role: "Software Developer",
  status: "Available for Freelance",
  location: "Lhokseumawe, Aceh, Indonesia",
  email: "ibrakhalid.dev@gmail.com",
  github: "https://github.com/Ibra-Khalid-Londang",
  linkedin: "https://linkedin.com/in/ibra-khalid-londang",
  website: "https://ibrakhalid.dev",
  cvPath: "/CV_Ibra_Khalid_Londang.pdf",
  portraitPath: "/ibra-portrait.webp",
  headline:
    "I build full-stack web and mobile apps, AI tools and computer vision systems. I study Informatics Engineering at Politeknik Negeri Lhokseumawe.",
  summary:
    "I study Informatics Engineering at Politeknik Negeri Lhokseumawe and build web, mobile and computer vision applications. I lead KOMIT’s education division. My team reached the Health track Top 10 at the Play IT! PLUS Hackathon Deeptech 2026.",
  stats: [
    { label: "Experience", value: "1+ Year" },
    { label: "Hackathon Health Track", value: "Top 10" },
    { label: "Published Book", value: "1 Title" },
    { label: "Portfolio Projects", value: "13" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "paradoks-mesuji",
    title: "Paradoks Mesuji",
    subtitle: "Education inequality dashboard · Lampung, Indonesia",
    period: "Nov – Dec 2026",
    category: "AI & Vision",
    secondaryCategories: ["Web & Mobile"],
    scope: "KomitPNL · 3 members · Final presentation on schooling gaps and correlations",
    summary:
      "Mesuji had Lampung’s lowest poverty rate in 2025, yet its residents averaged the fewest years of schooling. Our interactive dashboard explores that gap across 15 regencies and cities.",
    highlights: [
      "Compare schooling indicators by region and year using maps and charts built from Statistics Indonesia (BPS) data.",
      "Our team compared school density per square kilometre with school counts per resident and checked how the results changed when we excluded the two cities.",
      "We used K-means to group regions with similar education and economic indicators, then compared the groups with Ward’s hierarchical clustering.",
    ],
    metrics: ["Top 7 finalist", "15 regencies and cities", "2015–2026 data"],
    languages: ["Python", "TypeScript"],
    stack: ["Apache ECharts", "pandas", "GeoPandas", "SciPy", "scikit-learn", "Next.js", "React", "Tailwind CSS", "Zod", "Vitest", "Vercel"],
    liveUrl: "https://paradoks-mesuji.vercel.app/",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/paradoks-mesuji",
    caseStudyUrl: "/projects/paradoks-mesuji/",
    image: "/projects/paradoks-mesuji-cover.webp",
    imageAlt: "Paradoks Mesuji, Top 7 finalist, with Mesuji highlighted in gold on a map of Lampung",
    imageAspect: "landscape",
    cardSummary: "Explore education gaps across 15 regions in Lampung with maps, school density data and K-means clustering.",
    collaboration: "Team",
    featured: true,
  },
  {
    id: "siwowok",
    title: "SiWowok",
    subtitle: "Multi-Device Personal Finance & WhatsApp AI Bot",
    period: "Dec 2026",
    category: "Web & Mobile",
    secondaryCategories: ["AI & Vision", "Infrastructure"],
    scope: "Individual Project · Full-Stack Rust & Mobile",
    summary:
      "Lightweight personal finance manager across Web/PWA, Android APK (~6 MB), desktop, tablet, and smartwatch, integrated with a 24/7 WhatsApp AI bot for natural-language logging and zero-retention receipt OCR.",
    highlights: [
      "Engineered a lightweight Rust backend (Axum, Tokio, SQLx, SQLite WAL mode) with WhatsApp OTP + JWT auth, rate limiting, OWASP headers, and 25 automated Rust unit and integration tests.",
      "Integrated the Gemini Interactions API (gemini-3.5-flash-lite primary with automatic fallback) using HTTP/2 connection pooling and deterministic Rust guardrails for Indonesian natural-language parsing, confirmation draft queues, and in-memory zero-retention receipt OCR.",
      "Built an offline-first React, TypeScript, Tailwind CSS v4, and Dexie.js IndexedDB auto-sync frontend (~122 kB gzip), wrapped into a signed ~6 MB ARM64 Android APK via Tauri v2 and Kotlin MainActivity with automatic update checks (/api/app/version).",
      "Deployed 24/7 on Azure VM (Indonesia Central) with multi-stage Docker, Caddy, Node.js + Baileys WhatsApp bridge, and GitHub Actions CI/CD using GitFlow and automated APK signing to GitHub Releases.",
    ],
    metrics: ["~6 MB Android APK · ~122 kB Web", "25 Rust Tests"],
    languages: ["Rust", "TypeScript", "Kotlin", "SQL"],
    stack: ["Axum", "Tokio", "SQLx", "SQLite", "React", "Vite", "Tailwind CSS v4", "Dexie.js", "Tauri v2", "Gemini API", "Node.js", "Baileys", "Docker", "Caddy", "Azure VM", "GitHub Actions"],
    repoUrl: "https://github.com/Ibra-Khalid-Londang/SiWowok",
    caseStudyUrl: "/projects/siwowok/",
    image: "/projects/siwowok-cover.webp",
    imageAlt:
      "SiWowok multi-device product showcase across Web, Tablet, Mobile, and Smartwatch in Crystal Glass, Velvet Violet, and Clean Minimal themes",
    imageAspect: "landscape",
    cardSummary: "Track spending across devices, log purchases on WhatsApp and scan receipts with AI.",
    collaboration: "Individual",
    featured: true,
  },
  {
    id: "lumabooth",
    title: "LumaBooth",
    subtitle: "Browser photo studio",
    period: "Nov 2026",
    category: "Web & Mobile",
    secondaryCategories: ["UI/UX & Product"],
    scope: "Individual Project",
    summary:
      "A good strip can have one bad shot. I built LumaBooth so you can retake just that frame, change the layout and download the finished print without creating an account.",
    highlights: [
      "I used the same layout coordinates for the camera guide, previews and final JPG.",
      "A local draft keeps photos, clips and edits for 24 hours after the last capture. Saving a session to an account is a separate choice.",
    ],
    languages: ["TypeScript"],
    metrics: ["8 layouts", "8 collage templates", "14 filters"],
    stack: ["Next.js", "React", "Canvas API", "MediaRecorder", "Supabase Auth", "Supabase Storage", "IndexedDB", "Playwright", "Netlify"],
    liveUrl: "https://lumabooth-studio.netlify.app/",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/LumaBooth",
    caseStudyUrl: "/projects/lumabooth/",
    image: "/projects/lumabooth-cover.svg",
    imageAlt:
      "Two illustrated photo strips featuring a pair of cats in LumaBooth",
    imageAspect: "landscape",
    cardSummary: "Make photo strips and collages in your browser. Retake one shot, preview Live Photos and export a JPG.",
    collaboration: "Individual",
    featured: false,
  },
  {
    id: "gestura",
    title: "Gestura",
    subtitle: "ASL Alphabet Recognition System",
    period: "Nov 2026",
    category: "AI & Vision",
    secondaryCategories: ["Web & Mobile"],
    scope: "Team project · Desktop app integration, training data and documentation",
    summary:
      "Recognizes the ASL alphabet through a webcam, reading still handshapes for 24 letters and following the hand’s movement for J and Z.",
    highlights: [
      "Built a webcam-based ASL alphabet (A to Z) recognizer feeding MediaPipe hand landmarks into a static-pose model for 24 letters and a separate motion model for J and Z.",
      "Evaluated the recognizer on 88 held-out samples from a dataset of 625. It recognized 79 of 81 static images and all seven J/Z clips, for 86 of 88 correct (97.73%).",
      "Added per-user webcam calibration that raised static-pose accuracy from 62.5% to 100% (24/24) in a single-user test session.",
    ],
    metrics: ["97.73% Test Accuracy (86/88)", "62.5% to 100% Per-User Calibration"],
    languages: ["Python"],
    stack: ["MediaPipe", "OpenCV", "NumPy", "scikit-learn", "SVM"],
    liveUrl: "https://gestura-asl-ten.vercel.app/",
    repoUrl: "https://github.com/Gestura-Team/Gestura",
    repoKind: "restricted",
    caseStudyUrl: "/projects/gestura/",
    image: "/projects/gestura-cover.svg",
    imageAlt:
      "An illustrated hand signing V with 21 landmarks and Gestura’s prediction",
    imageAspect: "landscape",
    cardSummary: "Spell with a webcam using hand poses for 24 ASL letters and motion tracking for J and Z.",
    collaboration: "Team",
    featured: true,
  },
  {
    id: "farmasight",
    title: "FarmaSight",
    subtitle: "Medicine stock planning for pharmacy staff",
    period: "Oct – Nov 2026",
    category: "UI/UX & Product",
    secondaryCategories: ["Web & Mobile", "AI & Vision"],
    scope: "Team project · Health track · Proposal and UI/UX design",
    summary:
      "Explore stock forecasts for 12 sample medicines and record a reorder decision. I wrote the proposal and designed the pharmacy workflow.",
    highlights: [
      "Developed the idea with my team, wrote the competition proposal and designed the UI/UX prototype in Figma.",
      "Our field visits yielded stock data for five medicines. The dashboard uses synthetic inventory to demonstrate the review process.",
    ],
    metrics: ["Health track Top 10"],
    languages: ["PHP", "JavaScript"],
    stack: ["Laravel", "React", "Inertia.js", "SQLite", "Figma"],
    liveUrl: "https://farmasight-demo.vercel.app/",
    repoUrl: "https://github.com/FarmaSight",
    repoKind: "organization",
    caseStudyUrl: "/projects/farmasight/",
    image: "/projects/farmasight-cover.webp",
    imageAlt: "FarmaSight’s demand chart and reorder controls for a simulated medicine order",
    imageAspect: "landscape",
    cardSummary: "Review medicine stock forecasts and reorder decisions in a pharmacy workflow I designed.",
    collaboration: "Team",
    featured: false,
  },
  {
    id: "motocare",
    title: "MotoCare",
    subtitle: "Motorcycle Care & Roadside Assistance",
    period: "Nov – Dec 2026",
    category: "Web & Mobile",
    secondaryCategories: ["UI/UX & Product"],
    scope: "Team project · Product concept and UI/UX design",
    summary:
      "A Flutter app for riders in Lhokseumawe and North Aceh to request a mechanic and keep track of motorcycle maintenance. I helped shape the idea and designed the rider experience.",
    highlights: [
      "Shaped the product concept and designed the mobile interface and rider flows in Figma.",
      "Designed the journey from describing a breakdown and confirming a pickup point to following the mechanic’s progress.",
      "Grouped vehicle records, service costs and reminders around each motorcycle, with workshops and tutorials accessible from home.",
    ],
    languages: ["Dart"],
    stack: ["Flutter", "Figma", "Supabase", "flutter_map"],
    liveUrl: "https://motocare-ibra-demo.vercel.app/",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/MOTOCare",
    caseStudyUrl: "/projects/motocare/",
    image: "/projects/motocare-cover.webp",
    imageAlt: "MotoCare’s Flutter home screen beside a close-up of the simulated mechanic route",
    imageAspect: "landscape",
    cardSummary: "Request a mechanic and follow their route in a Flutter app. I designed the rider experience.",
    collaboration: "Team",
    featured: false,
  },
  {
    id: "ruangkita",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/RuangKita",
    title: "RuangKita",
    subtitle: "Mobile Chat Application",
    period: "Nov 2026",
    category: "Web & Mobile",
    scope: "Individual Project",
    summary:
      "Cross-platform username-based mobile messaging app built with Flutter and backed by Supabase authentication workflows.",
    highlights: [
      "Developed a username-based chat application with account registration, login, and password recovery powered by Supabase Auth.",
      "Structured responsive mobile chat views and authentication state management in Dart and Flutter.",
    ],
    languages: ["Dart"],
    stack: ["Flutter", "Supabase Auth", "Supabase Flutter", "Flutter Test"],
    image: "/projects/ruangkita.jpg",
    imageAlt: "RuangKita Flutter mobile chat application welcome screen",
    imageAspect: "portrait",
    cardSummary: "Chat by username with account registration and recovery built in Flutter and Supabase.",
    collaboration: "Individual",
    featured: false,
  },
  {
    id: "pilihanku",
    title: "PilihanKu",
    subtitle: "Affiliate catalog & link management",
    period: "Sep – Dec 2025",
    category: "Web & Mobile",
    secondaryCategories: ["UI/UX & Product"],
    scope: "Individual web project",
    summary: "One catalog link for an affiliate’s recommendations, with Shopee click tracking, link review reminders and PDF reports.",
    highlights: [
      "Built a searchable catalog of 24 demo products in six categories.",
      "Tracked outbound clicks and surfaced monthly product rankings and links due for review.",
    ],
    metrics: ["24 demo products · 6 categories"],
    languages: ["PHP", "JavaScript"],
    stack: ["Laravel 12", "MySQL", "Eloquent ORM", "Blade", "HTML", "CSS", "Tailwind CSS 3", "Alpine.js", "SVG", "Dompdf", "Laragon", "Composer", "npm", "Vite", "PHPUnit", "Playwright"],
    liveUrl: "https://pilihanku-ibra-demo.vercel.app/",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/PilihanKu",
    caseStudyUrl: "/projects/pilihanku/",
    image: "/projects/pilihanku-cover.webp",
    imageAlt: "PilihanKu’s public product catalog and the mobile affiliate dashboard",
    imageAspect: "landscape",
    cardSummary: "Manage affiliate links, track Shopee clicks and export monthly performance reports.",
    collaboration: "Individual",
    coursework: true,
    featured: false,
  },
  {
    id: "laundry",
    title: "LaundryKita",
    subtitle: "Laundry pickup & counter operations",
    period: "Sep – Dec 2025",
    category: "Web & Mobile",
    secondaryCategories: ["UI/UX & Product"],
    scope: "Web development · Pickup and counter workflows",
    summary:
      "A laundry pickup service for the area around Politeknik Negeri Lhokseumawe. One order number follows the laundry from the customer’s pickup request to the printed receipt.",
    highlights: [
      "Customers see their pickup fee before booking. Staff enter the weight or item count to calculate the final bill.",
      "Staff track washing and payment separately, review transfer receipts and export monthly totals for laundry services and pickup fees.",
    ],
    languages: ["PHP", "JavaScript", "HTML", "CSS", "SQL"],
    stack: ["Laravel 13", "Blade", "Eloquent ORM", "Tailwind CSS 3", "Vite", "MySQL", "SQLite", "Dompdf", "Laragon", "Composer", "npm", "PHPUnit", "Playwright"],
    liveUrl: "https://laundrykita-ibra-demo.vercel.app/",
    repoUrl: "https://github.com/Ibra-Khalid-Londang/LaundryKita",
    caseStudyUrl: "/projects/laundrykita/",
    image: "/projects/laundrykita-cover.webp",
    imageAlt: "LaundryKita’s customer service menu beside the staff dashboard on a phone",
    imageAspect: "landscape",
    cardSummary: "Follow a laundry order from pickup and weighing to payment and a printed receipt.",
    coursework: true,
    featured: false,
  },
  {
    id: "ethical-hacking-labs",
    title: "Ethical Hacking Labs",
    subtitle: "Cybersecurity coursework",
    period: "Sep – Nov 2026",
    category: "Cybersecurity",
    secondaryCategories: ["Infrastructure"],
    scope: "Academic practicals",
    summary: "I completed 19 security modules and selected four lab results covering malware, web applications, IoT and cloud access.",
    highlights: ["Documented the tools and topics for all 19 modules.", "Selected four screenshots from my practical reports."],
    metrics: ["19 practical modules"],
    languages: [],
    stack: ["Bettercap", "Metasploit", "sqlmap", "Docker", "AWS CLI", "OpenSSL"],
    caseStudyUrl: "/projects/ethical-hacking-labs/",
    image: "/projects/security-labs-cover.webp",
    imageAlt: "Ethical hacking lab notes with a cropped cloud challenge completion message",
    imageAspect: "landscape",
    cardSummary: "Explore four documented lab results across malware, web applications, IoT and cloud access.",
    coursework: true,
    featured: false,
  },
  {
    id: "multi-server-infra",
    title: "Multi-Server Administration Lab",
    subtitle: "Windows Server, Ubuntu Server & a Windows client",
    period: "Apr – Jun 2026",
    category: "Infrastructure",
    secondaryCategories: ["Cybersecurity"],
    scope: "Individual systems administration coursework",
    summary:
      "I configured a Windows domain and hosted a Laravel application on Ubuntu in a series of individual labs.",
    highlights: [
      "Administered directory, network, file and web services on Windows and hosted a Laravel application with SQLite on Ubuntu.",
      "Completed the practical work individually. DigiSix shared the presentation, with members covering different modules.",
    ],
    languages: ["PowerShell", "PHP"],
    stack: ["Windows Server", "Ubuntu Server", "Active Directory", "VMware Workstation", "VirtualBox", "IIS", "Apache", "Nginx", "Laravel", "SQLite", "OpenSSH"],
    caseStudyUrl: "/projects/multi-server-infra/",
    image: "/projects/sysadmin-cover.webp",
    imageAlt: "A Windows PowerShell firewall rule and the DigiSix lab website open in a virtual client",
    imageAspect: "landscape",
    cardSummary: "Configure a Windows domain and host a Laravel app on Ubuntu with client-side checks.",
    collaboration: "Individual",
    coursework: true,
    featured: false,
  },
  {
    id: "hospital-uml",
    title: "Hospital Information System (Cut Mutia Hospital)",
    subtitle: "UML System Architecture",
    period: "Academic Project",
    category: "UI/UX & Product",
    scope: "Team Project",
    summary:
      "Designed the UML architecture (use case, class, sequence, and activity diagrams) for hospital workflows.",
    highlights: [
      "Modeled core clinical and administrative modules as part of a software engineering team.",
    ],
    languages: [],
    stack: ["UML", "Use case diagrams", "Class diagrams", "Sequence diagrams", "Activity diagrams"],
    image: "/projects/hospital-uml-cover.webp",
    imageAlt: "Class diagram from the Cut Mutia hospital design report",
    imageAspect: "landscape",
    cardSummary: "Model patient registration, clinical records and pharmacy workflows with UML diagrams.",
    collaboration: "Team",
    coursework: true,
    featured: false,
  },
  {
    id: "object-detection-radar",
    title: "Object Detection Radar",
    subtitle: "Hardware-Software Ultrasonic Prototype",
    period: "Hardware Prototype",
    category: "UI/UX & Product",
    scope: "Individual / Lab Project",
    summary:
      "Built an ultrasonic scanning radar prototype pairing an Arduino microcontroller with real-time Processing visualization.",
    highlights: [
      "Integrated Arduino sensor sweeps with a Processing radar interface for live distance plotting.",
    ],
    languages: ["C++", "Java (Processing)"],
    stack: ["Arduino", "Processing", "Serial communication"],
    image: "/projects/object-detection-radar-cover.webp",
    imageAlt: "Arduino radar prototype with the live distance plot on a laptop",
    imageAspect: "landscape",
    cardSummary: "Plot live distance readings from an Arduino ultrasonic sensor in a Processing interface.",
    collaboration: "Individual",
    coursework: true,
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { category: "Languages", items: ["PHP", "JavaScript", "SQL", "TypeScript", "Python", "Dart", "Java", "C++", "Rust", "Kotlin", "PowerShell"] },
  { category: "Web & mobile", items: ["Laravel", "Blade", "Inertia.js", "HTML", "CSS", "Tailwind CSS", "Alpine.js", "SVG", "React", "Next.js", "Node.js", "Axum", "Tokio", "Flutter", "flutter_map", "Tauri v2", "Baileys"] },
  { category: "Data & reporting", items: ["MySQL", "Eloquent ORM", "SQLite", "SQLx", "Supabase Auth", "Supabase Storage", "IndexedDB", "Dexie.js", "Dompdf", "pandas", "GeoPandas", "SciPy", "Apache ECharts", "Zod"] },
  { category: "AI, vision & hardware", items: ["Gemini API", "MediaPipe", "OpenCV", "NumPy", "scikit-learn", "SVM", "Arduino", "Processing"] },
  { category: "Design", items: ["Figma", "UI/UX design", "Interactive prototyping", "UML"] },
  { category: "Infrastructure", items: ["Docker", "Caddy", "Azure VM", "Vercel", "Netlify", "Nginx", "Apache", "Ubuntu Server", "Windows Server", "Active Directory", "IIS", "OpenSSH", "VMware Workstation", "VirtualBox"] },
  { category: "Development & testing", items: ["Git", "GitHub Actions", "Laragon", "Composer", "npm", "Vite", "Vitest", "PHPUnit", "Playwright", "Flutter Test"] },
  { category: "Cybersecurity", items: ["Zenmap", "DNSRecon", "Nikto", "Metasploit", "Bettercap", "Docker", "DVWA", "sqlmap", "AWS CLI", "Hashcat", "John the Ripper", "OpenSSL"] },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Data and Operations Support Intern",
    organization: "PT Pelabuhan Indonesia (Persero)",
    location: "Pangkalan Susu, North Sumatra",
    period: "Jan – Apr 2023",
    type: "Work",
    bullets: ["I helped the logistics team document port operations during my vocational school internship."],
    details: [
      "Assisted the logistics team at Pelindo Pangkalan Susu, North Sumatra in managing and documenting daily port operational data.",
      "Maintained structured operational logs and administrative records to keep port activity documentation accurate and traceable.",
      "Collaborated with logistics staff to verify data entries and support routine operational reporting during the vocational high school internship.",
    ],
  },
  {
    role: "Head of Education",
    organization: "Komunitas Mahasiswa IT (KOMIT)",
    location: "Lhokseumawe, Aceh",
    period: "May 2026 – present",
    type: "Organization",
    bullets: [
      "I run study sessions, mentor student projects and organize talks on preparing for internships.",
    ],
    details: [
      "Organize structured technical study classes to help campus IT members strengthen practical programming and software development skills.",
      "Mentor student project teams on architecture, debugging, and shipping portfolio-ready web and mobile applications.",
      "Coordinate career and internship-readiness programs; previously planned the rundown and supported moderators for the 'From Hello World to Hired' webinar (Feb – Apr 2026).",
    ],
  },
  {
    role: "Education Division Board Member",
    organization: "Improving English Club of Polytechnic (IECLOP)",
    location: "Lhokseumawe, Aceh",
    period: "May 2025 – present",
    type: "Organization",
    bullets: [
      "I coordinate guest speakers for the club’s Special Class program.",
    ],
    details: [
      "Coordinate and liaise with guest speakers for the club’s Special Class program to support practical English learning for members.",
      "Chaired the Grand Deliberation (Musyawarah Besar) in December 2025 as Presidium I (Chief Presiding Officer), overseeing parliamentary procedure and resolution discussions.",
    ],
  },
  {
    role: "Member, Student Welfare Division",
    organization: "HIMATIK (Himpunan Mahasiswa Teknologi Informasi dan Komputer)",
    location: "Lhokseumawe, Aceh",
    period: "Jun – Nov 2026",
    type: "Organization",
    bullets: [
      "I hosted the department’s academic graduation ceremony in September 2026.",
    ],
    details: [
      "Served as Master of Ceremony for the TIK Department Yudisium ceremony in September 2026, guiding the formal academic proceedings.",
      "Supported student welfare programs and cross-division coordination within the Informatics and Computer Engineering student association.",
    ],
  },
];

export const EDUCATION = {
  institution: "Politeknik Negeri Lhokseumawe",
  degree: "Informatics Engineering",
  program: "Applied bachelor’s program (D4)",
  location: "Lhokseumawe, Aceh",
  period: "Aug 2024 – present",
  coursework: [
    "Object-Oriented Programming (Java)",
    "Data Structures",
    "Software Engineering",
    "Web Development",
    "Artificial Intelligence",
    "Cybersecurity",
    "System and Network Administration",
  ],
  languages: ["Indonesian (Native)", "English (Professional Working Proficiency)"],
};

export const MESUJI_CERTIFICATE = "/achievements/paradoks-mesuji-certificate.pdf";

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    evidenceId: "paradoks-mesuji",
    title: "AI & Coding Dashboard Challenge",
    distinction: "Top 7 finalist",
    organizer: "UIN Raden Intan Lampung",
    category: "Competition",
    date: "Dec 2026",
    description:
      "Amirullah, Imam Nawawi and I represented Politeknik Negeri Lhokseumawe as Team KomitPNL. We reached the student final with Paradoks Mesuji, a dashboard on education inequality in Lampung.",
    status: "Education track",
  },
  {
    evidenceId: "farmasight",
    title: "FarmaSight at Play IT! PLUS Hackathon Deeptech",
    distinction: "Top 10 finalist · Health track",
    organizer: "Politeknik Negeri Malang",
    category: "Competition",
    date: "Oct – Nov 2026",
    description:
      "Our team reached Stage 2 with a stock planning tool for pharmacies. I wrote the proposal and designed the reorder workflow.",
  },
  {
    evidenceId: "chelution-pkm",
    title: "Campus PKM funding for Chelution",
    category: "Campus funding",
    date: "2026",
    description: "I proposed Chelution’s business for funding through the campus Student Creativity Program (PKM). The campus approved and disbursed the funds. The proposal is eligible for the 2027 national PKM selection.",
  },
  {
    evidenceId: "adapter",
    title: 'Desain Pattern ADAPTER: Pola Desain Perangkat Lunak',
    category: "Publication",
    date: "2026",
    description:
      "Authored a technical book covering SOLID principles and structural design patterns implemented in Java.",
  },
  {
    evidenceId: "narasi",
    title: "Jejak Belajar Anak Pesisir · National Essay Competition",
    category: "Competition",
    date: "NARASI 2026",
    description:
      "Co-authored with Abadan Syakira for Awaremind National Competition: NARASI 2026. Based on interviews with Cendikia Foundation organizers at Sekolah Pesisir Pusong, we proposed Kartu Jejak Belajar, a low-cost double-sided A5 formative assessment card that preserves each child’s literacy progress across weekly rotating volunteers while protecting privacy with anonymous codes.",
    status: "Team entry · Rank 14 of 107 scored entries (85.42) · Participant",
  },
  {
    evidenceId: "english-learning",
    title: "Autonomous English Learning via Short-Form Video",
    category: "Research",
    date: "Jul 2026",
    description:
      "Co-authored a descriptive survey of 44 students about how they use TikTok for independent English learning.",
  },
  {
    evidenceId: "cekdulu",
    title: "CekDulu · National Student Essay Competition",
    category: "Competition",
    date: "DEFORKAFEST 2026",
    description:
      "I led Tim Disiplin Bot and co-wrote this essay with Amirullah and Imam Nawawi. Drawing on a survey of 53 people in Lhokseumawe and North Aceh, we proposed a WhatsApp service where people could check suspicious messages with AI and choose whether to ask a family member for help.",
    status: "Team entry · Participant",
  },
  {
    evidenceId: "sentra",
    title: "SENTRA · UI/UX Design Competition",
    category: "Competition",
    date: "DEFORKAFEST 2026",
    description:
      "Campus activities at Politeknik Negeri Lhokseumawe can overlap with classes and lab sessions. For my individual entry, I designed a Figma prototype that lets students check for a clash before registering. Organizers use a companion web dashboard to move an event and notify participants of the new room.",
    status: "Individual entry · Participant",
  },
];
