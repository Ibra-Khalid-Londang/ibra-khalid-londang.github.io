export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: "Web & Mobile" | "AI & Vision" | "UI/UX & Product" | "Infrastructure";
  scope: string;
  summary: string;
  highlights: string[];
  metrics?: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  previewUrl?: string;
  image?: string;
  imageAlt?: string;
  imageAspect?: "landscape" | "portrait";
  featured: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Work" | "Leadership";
  bullets: string[];
}

export interface AchievementItem {
  evidenceId: "farmasight" | "adapter" | "english-learning";
  title: string;
  category: "Competition" | "Publication" | "Research";
  date: string;
  description: string;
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
  email: "ibrakhalidlondang06@gmail.com",
  phone: "+62 822-7656-4469",
  github: "https://github.com/ibra-khalid-londang",
  linkedin: "https://linkedin.com/in/ibra-khalid-londang",
  website: "https://ibrakhalid.dev",
  cvPath: "/CV_Ibra_Khalid_Londang.pdf",
  portraitPath: "/ibra-portrait.webp",
  headline: "I build web and mobile apps and train computer vision models to recognize hand gestures.",
  summary:
    "Informatics Engineering student (5th semester) at State Polytechnic of Lhokseumawe building full-stack web and mobile apps with Laravel, Next.js, Flutter, and Supabase, alongside computer vision systems in Python. Health track Top 10 finalist at Play IT! PLUS Hackathon Deeptech 2026, software house team member, and Head of Education at KOMIT.",
  stats: [
    { label: "Experience", value: "1+ Year" },
    { label: "Hackathon Health Track", value: "Top 10" },
    { label: "Published Book", value: "1 Title" },
    { label: "Core Projects", value: "7+" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "lumabooth",
    title: "LumaBooth",
    subtitle: "Web Photobooth Application",
    period: "Nov 2026",
    category: "Web & Mobile",
    scope: "Individual Project",
    summary:
      "Take a series of photos in your browser, choose a frame for the finished strip, and save it to a private gallery.",
    highlights: [
      "Built a web photobooth with camera controls, selectable photo layouts, and vintage frames.",
      "Implemented a private per-user gallery to save, open, and delete photos and Live Photo clips using Supabase Auth and Storage.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase Auth", "Supabase Storage"],
    liveUrl: "https://lumabooth-studio.netlify.app/",
    image: "/projects/lumabooth-strip.webp",
    imageAlt:
      "Two LumaBooth photo strips with the Velvet Star and Peta Langit frames",
    imageAspect: "landscape",
    featured: true,
  },
  {
    id: "gestura",
    title: "Gestura",
    subtitle: "ASL Alphabet Recognition System",
    period: "Nov 2026",
    category: "AI & Vision",
    scope: "Team Project",
    summary:
      "Recognizes the ASL alphabet through a webcam, reading still handshapes for 24 letters and following the hand’s movement for J and Z.",
    highlights: [
      "Built a webcam-based ASL alphabet (A to Z) recognizer feeding MediaPipe hand landmarks into a static-pose model for 24 letters and a separate motion model for J and Z.",
      "Evaluated the recognizer on 88 held-out samples from a dataset of 625. It recognized 79 of 81 static images and all seven J/Z clips, for 86 of 88 correct (97.73%).",
      "Added per-user webcam calibration that raised static-pose accuracy from 62.5% to 100% (24/24) in a single-user test session.",
    ],
    metrics: ["97.73% Test Accuracy (86/88)", "62.5% to 100% Per-User Calibration"],
    stack: ["Python", "MediaPipe", "SVM", "Computer Vision"],
    caseStudyUrl: "/projects/gestura/",
    image: "/projects/gestura-recognition.webp",
    imageAlt:
      "A hand forming the letter V, with 21 tracked landmarks and Gestura’s matching prediction",
    imageAspect: "landscape",
    featured: true,
  },
  {
    id: "farmasight",
    title: "FarmaSight",
    subtitle: "Medicine Stock Monitoring Prototype",
    period: "Oct 2026 - Nov 2026",
    category: "UI/UX & Product",
    scope: "Team Project, Health Track",
    summary:
      "Helps clinic pharmacy staff spot medicines at risk of running out and review a suggested reorder using simulated stock data.",
    highlights: [
      "Authored the competition proposal and designed an interactive UI prototype populated with simulated operational data.",
      "Placed in the Health track Top 10 at Play IT! PLUS Hackathon Deeptech 2026 and advanced to the prototype stage.",
    ],
    metrics: ["Health track Top 10"],
    stack: ["UI/UX Design", "Prototyping", "Figma"],
    previewUrl: "/achievements/farmasight-prototype.pdf",
    image: "/projects/farmasight-workflow.webp",
    imageAlt: "Two screens from the FarmaSight prototype showing how a stock alert leads to an action",
    imageAspect: "landscape",
    featured: true,
  },
  {
    id: "ruangkita",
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
    stack: ["Flutter", "Dart", "Supabase Auth"],
    image: "/projects/ruangkita.jpg",
    imageAlt: "RuangKita Flutter mobile chat application welcome screen",
    imageAspect: "portrait",
    featured: true,
  },
  {
    id: "pilihanku-laundry",
    title: "Rekomendasi PilihanKu & Laundry System",
    subtitle: "Full-Stack Laravel Web Applications",
    period: "Nov 2025 - Dec 2025",
    category: "Web & Mobile",
    scope: "Web Development",
    summary:
      "Two end-to-end Laravel web applications covering affiliate link management and operational laundry tracking.",
    highlights: [
      "Built Rekomendasi PilihanKu, an end-to-end affiliate link management web application.",
      "Developed a Laundry Management System with an interactive front end for order and workflow tracking.",
    ],
    stack: ["PHP", "Laravel", "SQLite", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "motocare",
    title: "MotoCare",
    subtitle: "Auto Repair Service App Prototype",
    period: "Nov 2026 - Present",
    category: "UI/UX & Product",
    scope: "Team Project",
    summary:
      "Service marketplace prototype connecting vehicle owners with mechanics across customer, mechanic, and admin flows.",
    highlights: [
      "Designed the product concept and UI flows for customer booking, mechanic dispatch, and admin management.",
      "Created simulated service tracking screens in Figma.",
    ],
    stack: ["Figma", "UI/UX Design", "Prototyping"],
    featured: true,
  },
  {
    id: "multi-server-infra",
    title: "Multi-Server Infrastructure Deployment",
    subtitle: "Windows & Ubuntu Server Virtualization",
    period: "Apr 2026 - Jun 2026",
    category: "Infrastructure",
    scope: "Systems & Network Engineering",
    summary:
      "Virtualized network and web hosting infrastructure running Windows Server and Ubuntu Server on VMware.",
    highlights: [
      "Configured Windows Server with Active Directory, DNS, DHCP, DFS, and IIS for client-server connectivity.",
      "Deployed Ubuntu Server with Apache/Nginx, Laravel production hosting, and SSL/TLS encryption.",
    ],
    stack: ["VMware", "Windows Server", "Ubuntu Server", "Apache/Nginx", "SSL/TLS"],
    featured: true,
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
    stack: ["UML System Design", "Software Engineering"],
    featured: false,
  },
  {
    id: "object-detection-radar",
    title: "Object Detection Radar",
    subtitle: "Hardware-Software Ultrasonic Prototype",
    period: "Hardware Prototype",
    category: "AI & Vision",
    scope: "Individual / Lab Project",
    summary:
      "Built an ultrasonic scanning radar prototype pairing an Arduino microcontroller with real-time Processing visualization.",
    highlights: [
      "Integrated Arduino sensor sweeps with a Processing radar interface for live distance plotting.",
    ],
    stack: ["Arduino", "Processing", "Embedded Systems"],
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["PHP", "Python", "Java", "JavaScript", "TypeScript", "Dart"],
  },
  {
    category: "Frameworks & UI",
    items: ["Laravel", "Next.js", "Flutter", "Tailwind CSS", "React"],
  },
  {
    category: "Backend & Data",
    items: ["Supabase Auth", "Supabase Storage", "SQLite"],
  },
  {
    category: "AI & Computer Vision",
    items: ["Computer Vision", "Machine Learning", "MediaPipe", "SVM"],
  },
  {
    category: "Design & Modeling",
    items: ["Figma", "UI/UX Design", "Prototyping", "UML System Design"],
  },
  {
    category: "Infrastructure & Tools",
    items: [
      "Ubuntu Server (Apache/Nginx, SSL/TLS)",
      "Windows Server (AD, DNS, DHCP, DFS, IIS)",
      "VMware",
      "Git",
      "Arduino",
      "Processing",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Team Member",
    organization: "Chelution (Software House)",
    location: "Lhokseumawe, Aceh",
    period: "Oct 2026 - Present",
    type: "Work",
    bullets: [
      "Collaborating on establishing a digital agency delivering website and application development services for local MSMEs.",
      "Co-authored a Student Creativity Program (PKM) proposal for national funding to support the startup's services.",
    ],
  },
  {
    role: "Intern, Data and Operational Support",
    organization: "PT Pelabuhan Indonesia (Persero), Pelindo",
    location: "Pangkalan Susu, North Sumatra",
    period: "Jan 2023 - Apr 2023",
    type: "Work",
    bullets: [
      "Assisted the logistics team by managing and documenting port operational data during Vocational High School internship.",
    ],
  },
  {
    role: "Head of Education Division",
    organization: "Komunitas Mahasiswa IT (KOMIT)",
    location: "Lhokseumawe, Aceh",
    period: "May 2026 - Present",
    type: "Leadership",
    bullets: [
      "Lead study classes, project mentoring, and tech talks focused on career development and internship readiness.",
      "Organized the 'From Hello World to Hired' tech internship readiness webinar (Feb - Apr 2026), planning the rundown and supporting moderators.",
    ],
  },
  {
    role: "Education Division Board Member",
    organization: "Improving English Club of Polytechnic (IECLOP)",
    location: "Lhokseumawe, Aceh",
    period: "May 2025 - Present",
    type: "Leadership",
    bullets: [
      "Person-in-Charge of the 'Special Class' program, scouting and coordinating guest speakers.",
      "Led the Grand Deliberation (Musyawarah Besar) in Dec 2025 as Presidium 1 (Chief Presiding Officer), managing parliamentary procedure and conflict resolution.",
    ],
  },
  {
    role: "Member, Student Welfare Division",
    organization: "HIMATIK (Himpunan Mahasiswa Teknologi Informasi dan Komputer)",
    location: "Lhokseumawe, Aceh",
    period: "Jun 2026 - Nov 2026",
    type: "Leadership",
    bullets: [
      "Served as Master of Ceremony at the TIK Department Yudisium ceremony (Sep 2026), hosting and guiding the formal proceedings.",
    ],
  },
];

export const EDUCATION = {
  institution: "State Polytechnic of Lhokseumawe (PNL)",
  degree: "Bachelor of Applied Science, Informatics Engineering (5th Semester)",
  location: "Lhokseumawe, Aceh",
  period: "Aug 2024 - Present",
  coursework: [
    "Object-Oriented Programming (Java)",
    "Data Structures",
    "Software Engineering",
    "Web Development",
    "Artificial Intelligence",
    "Cyber Security",
    "System and Network Administration",
  ],
  languages: ["Indonesian (Native)", "English (Professional Working Proficiency)"],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    evidenceId: "farmasight",
    title: "FarmaSight at Play IT! PLUS Hackathon Deeptech",
    category: "Competition",
    date: "Oct - Nov 2026",
    description:
      "Our team advanced to the prototype stage as a Health track Top 10 finalist at Politeknik Negeri Malang.",
  },
  {
    evidenceId: "adapter",
    title: 'Book Author: "Desain Pattern ADAPTER: Pola Desain Perangkat Lunak"',
    category: "Publication",
    date: "Jun 2026",
    description:
      "Authored a technical book covering SOLID principles and structural design patterns implemented in Java.",
  },
  {
    evidenceId: "english-learning",
    title: "Research Collaboration: Autonomous English Learning via Short-Form Video",
    category: "Research",
    date: "Jul 2026",
    description:
      "Co-authored a descriptive survey of 44 students about how they use TikTok for independent English learning.",
  },
];
