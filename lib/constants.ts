export const PERSONAL = {
  name: "Krish Patel",
  title: "Software Developer.",
  shortBio: "Transforming ideas into scalable, performant digital products.",
  aboutBio: "I'm an innovative [Computer Engineering] student with strong programming skills and hands-on experience in [mobile app development], [web development], and [IoT solutions]. I build with [React Native], [Next.js], and [Node.js] — crafting digital products that are fast, scalable, and delightful to use. My work spans from production mobile apps to prize-winning [mathematical optimization] and embedded [ESP32] systems. I'm always chasing clean code and meaningful impact.",
  email: "krishpatel27x@gmail.com",
  phone: "+91-***-***-0159",
  location: "Vadodara, Gujarat – 390008",
  github: "https://github.com/patelkrish-27",
  linkedin: "https://www.linkedin.com/in/krish-patel-08209a29a",
  whatsapp: "https://wa.me/919512140159",
  bio: "Innovative Computer Engineering student with strong programming skills and hands-on experience in mobile app development, web development, and IoT solutions. Seeking opportunities to leverage technical expertise in building impactful digital solutions while expanding knowledge in emerging technologies.",
  highlightedWords: ["mobile app development", "web development", "IoT solutions"],
};

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_INFO = [
  { icon: "User", label: "NAME", value: "Krish Patel" },
  { icon: "Mail", label: "EMAIL", value: "krishpatel27x@gmail.com" },
  { icon: "Phone", label: "PHONE", value: "+91-***-***-0159" },
  { icon: "MapPin", label: "LOCATION", value: "Vadodara, Gujarat" },
  { icon: "GraduationCap", label: "DEGREE", value: "B.Tech in CSE" },
];

export const SERVICES = [
  {
    icon: "Smartphone",
    title: "Mobile Development",
    description:
      "Building cross-platform mobile apps using React Native and Flutter. Delivered production apps like Webby and CallMyHero.",
  },
  {
    icon: "Code2",
    title: "Web Development",
    description:
      "Full-stack MERN web applications. From freelance landing pages to complex real-time booking platforms.",
  },
  {
    icon: "Cpu",
    title: "IoT & Embedded Systems",
    description:
      "ESP32 and Arduino-powered smart home systems. Experience in wireless control, sensor integration, and automation.",
  },
  {
    icon: "LineChart",
    title: "Optimization & Modeling",
    description:
      "Mathematical modeling and operations research for real-world logistics problems. Adani Hackathon 2nd Prize winner.",
  },
  {
    icon: "Wrench",
    title: "Dev Tools & Workflows",
    description:
      "Proficient in Git, GitHub, Firebase, VS Code, and Postman for collaborative and scalable development.",
  },
  {
    icon: "AppWindow",
    title: "UI/UX & Responsive Design",
    description:
      "Designing clean, accessible interfaces that work seamlessly from mobile to widescreen desktop.",
  },
];

export const SKILLS: Record<string, string[]> = {
  Mobile: ["React Native", "Expo", "Flutter", "Dart"],
  Frontend: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  Backend: ["Node.js", "Express.js", "MongoDB", "Firebase"],
  "IoT / Hardware": ["C/C++", "Arduino", "ESP32", "Embedded Systems"],
  Optimization: ["Python", "Mathematical Modeling", "Operations Research"],
  Tools: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Render"],
};

export const PROCESS = [
  {
    number: "01",
    icon: "Lightbulb",
    title: "Discovery & Ideation",
    description: "Understanding requirements, research, wireframing, and scoping.",
  },
  {
    number: "02",
    icon: "Code2",
    title: "Design & Development",
    description: "Building with clean code, responsive layouts, and modern frameworks.",
  },
  {
    number: "03",
    icon: "Rocket",
    title: "Testing & Deployment",
    description: "QA, performance checks, and deploying to production (Vercel/Netlify).",
  },
  {
    number: "04",
    icon: "Wrench",
    title: "Maintenance & Support",
    description: "Post-launch monitoring, updates, and continuous improvements.",
  },
];

export type Project = {
  id: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  github?: string | null;
  live?: string | null;
  badge?: string | null;
  image: string;
  hasDetail?: boolean;
  altText: string;
};

export const PROJECTS: Project[] = [
  {
    id: "bookmyseat",
    title: "BookMySeat — Movie Ticket Booking Platform",
    date: "August 2026",
    description:
      "Production full-stack movie ticket booking platform on an 11-table PostgreSQL schema with 2-layer Redis + pessimistic DB seat locking, idempotent Razorpay payments, async Thymeleaf e-tickets, and an admin seat-map builder.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL", "Redis", "Razorpay"],
    github: "https://github.com/patelkrish-27/bookMySeat",
    live: "https://bookmyseat-flax.vercel.app",
    badge: null,
    image: "/bookmyseat.png",
    hasDetail: true,
    altText: "BookMySeat Movie Ticket Booking Platform Homepage",
  },
  {
    id: "adani",
    title: "Adani Hack Innovate 2026 — Clinker Optimizer",
    date: "January 2026",
    description:
      "Mathematical optimization for clinker production and transport cost reduction. Secured 2nd Prize (₹50,000) at Adani's national innovation hackathon.",
    tech: ["Python", "Operations Research", "Mathematical Modeling"],
    github: null,
    live: null,
    badge: "🏆 2nd Prize — ₹50,000",
    image: "/adani.svg",
    altText: "Adani Hack Innovate 2026 Clinker Optimizer Architecture",
  },
  {
    id: "webby",
    title: "Webby — Restaurant Discovery App",
    date: "Jan 2025 – Apr 2025",
    description:
      "Full-stack MERN + React Native app for restaurant discovery, table booking, and mood-based food suggestions.",
    tech: ["React Native", "Expo", "TypeScript", "Node.js", "Express.js", "MongoDB", "Firebase"],
    github: "https://github.com/patelkrish-27/webby",
    live: null,
    badge: null,
    image: "/webby.png",
    hasDetail: true,
    altText: "Webby Restaurant Discovery App Interface Screenshot",
  },
  {
    id: "fivestar",
    title: "5starjourney.in — Travel Agency",
    date: "Apr – May 2025",
    description:
      "Freelance live production website — fully responsive, SEO-optimized, deployed for a travel agency client.",
    tech: ["HTML", "CSS", "JavaScript", "React.js"],
    github: null,
    // live: "https://5starjourney.in",
    badge: null,
    image: "/5starjourney.png",
    altText: "5starjourney.in Travel Agency Website Homepage",
  },
  {
    id: "ismart",
    title: "Smart Switches — IoT Home Automation",
    date: "Jun – Nov 2024",
    description:
      "ESP32 + Arduino smart home system with React Native mobile app for remote Wi-Fi control of appliances.",
    tech: ["C/C++", "ESP32", "Arduino", "React Native"],
    github: null,
    live: null,
    badge: null,
    image: "/iSmart.png",
    altText: "iSmart Smart Switches Mobile App Dashboard Interface",
  },
  {
    id: "callmyhero",
    title: "CallMyHero — Emergency Assistance App",
    date: "July 2023",
    description:
      "Flutter emergency assistance app. Awarded Best Application at CodeDay Hackathon.",
    tech: ["Flutter", "Dart", "Firebase"],
    github: null,
    live: null,
    badge: "🏆 Best App — CodeDay",
    image: "/callmyhero.png",
    altText: "CallMyHero Emergency Assistance App Mobile View",
  },
];

export const TIMELINE = [
  {
    date: "Aug 2026",
    type: "🚀 Project",
    title: "Full-Stack Developer",
    org: "BookMySeat",
    detail: "Engineered a Spring Boot 4 + React 19 cinema booking platform with 8-min Redis SETNX locks, PostgreSQL pessimistic locking, idempotent Razorpay checkout, and async Thymeleaf tickets.",
  },
  {
    date: "Jan 2026",
    type: "🏆 Achievement",
    title: "2nd Prize — Adani Hack Innovate",
    org: "Adani Group",
    detail: "Clinker optimizer model; awarded ₹50,000 prize at national innovation hackathon.",
  },
  {
    date: "Apr–May 2025",
    type: "💼 Freelance",
    title: "Web Developer",
    org: "5starjourney.in",
    detail: "Built and deployed a fully responsive, SEO-optimized travel agency website.",
  },
  {
    date: "Jan–Apr 2025",
    type: "🚀 Project",
    title: "Full-Stack Developer",
    org: "Webby App",
    detail: "Developed MERN + React Native restaurant discovery and booking platform.",
  },
  {
    date: "Jun–Nov 2024",
    type: "🔌 Project",
    title: "IoT Developer",
    org: "Smart Switches",
    detail: "Built ESP32/Arduino home automation system with React Native mobile control.",
  },
  {
    date: "Jul 2023",
    type: "🏆 Achievement",
    title: "Best Application — CodeDay Hackathon",
    org: "CodeDay",
    detail: "CallMyHero Flutter emergency app won Best Application award.",
  },
  {
    date: "2022–2025",
    type: "🎓 Education",
    title: "Diploma in Computer Science & Engineering",
    org: "MSU Polytechnic, Vadodara",
    detail: "Scored up to 82.3%. Coursework in programming, networks, embedded systems.",
  },
  {
    date: "2021–2022",
    type: "🎓 Education",
    title: "Secondary School Certificate (SSC)",
    org: "Ambe Vidhyalay",
    detail: "Passed with 87% aggregate.",
  },
];

export const CONTACT_INFO = [
  { icon: "Mail", label: "Email", value: "krishpatel27x@gmail.com", href: "mailto:krishpatel27x@gmail.com" },
  { icon: "Phone", label: "Phone", value: "+91-***-***-0159", href: "tel:+919512140159" },
  { icon: "MapPin", label: "Location", value: "Vadodara, Gujarat – 390008", href: null },
  { icon: "Github", label: "GitHub", value: "patelkrish-27", href: "https://github.com/patelkrish-27" },
  { icon: "Linkedin", label: "LinkedIn", value: "krish-patel-08209a29a", href: "https://www.linkedin.com/in/krish-patel-08209a29a" },
  { icon: "MessageCircle", label: "WhatsApp", value: "+91-***-***-0159", href: "https://wa.me/919512140159" },
];

export const TYPEWRITER_ROLES = [
  "Software Developer",
  "Web Developer",
  "App Developer",
  "Problem Solver",
];
