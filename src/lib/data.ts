export const siteConfig = {
  name: "Lalu Ferdian Yusuf",
  title: "Software Engineer | Full Stack Developer | React Native Developer",
  subtitle:
    "Building scalable web and mobile applications with modern technologies.",
  email: "lferdianyusuf@gmail.com",
  location: "Praya, Central Lombok, West Nusa Tenggara, Indonesia",
  github: "https://github.com/laluferdianyusuf",
  linkedin: "https://www.linkedin.com/in/lalu-ferdian-yusuf-670687232/",
  description:
    "Software Developer with 3+ years of experience building scalable web and mobile applications. Expert in React, Next.js, React Native, and Node.js.",
  url: "https://laluferdian.dev",
  profileImage: "/profile.jpeg",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/laluferdianyusuf",
    icon: "github" as const,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/lalu-ferdian-yusuf-670687232/",
    icon: "linkedin" as const,
  },
  {
    name: "Email",
    href: "mailto:lferdianyusuf@gmail.com",
    icon: "mail" as const,
  },
];

export const stats = [
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Projects Completed", value: 10, suffix: "+" },
  { label: "Organizations Worked With", value: 5, suffix: "+" },
  { label: "Production Applications", value: 4, suffix: "+" },
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Mobile",
    skills: ["React Native", "Expo"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST API"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "MySQL", "SQLite"],
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Figma"],
    color: "from-rose-500 to-red-500",
  },
];

export const experiences = [
  {
    id: 1,
    title: "Full Stack Mobile Developer",
    company: "PT Inspira Internusa (NTBHub)",
    period: "2025 - Present",
    description:
      "Developing and maintaining NTBHub, a mobile platform connecting communities, businesses, and event organizers across West Nusa Tenggara. Responsible for frontend development, API integration, authentication systems, state management, performance optimization, and deployment using Expo EAS.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
      "REST API",
    ],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "Transformasi Perempuan Dotcom (Aduanku)",
    period: "July 2024 - Present",
    description:
      "Developing and maintaining complaint reporting and case management systems. Responsible for frontend and backend development, database architecture, API development, authentication, deployment, and system maintenance.",
    technologies: ["React Native", "Node.js", "PostgreSQL", "Express.js"],
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "PEKA Listrik - PT PLN (Persero)",
    period: "July 2024 - August 2024",
    description:
      "Developed a mobile application for electrical monitoring and management. Successfully delivered the application from development to production and contributed to publishing it on Google Play Store.",
    technologies: ["React Native", "Node.js", "PostgreSQL"],
  },
  {
    id: 4,
    title: "Freelance Full Stack Developer",
    company: "Tivocy - PT PLN (Persero)",
    period: "October 2023 - December 2023",
    description:
      "Developed web and mobile applications for vendor monitoring, dashboard systems, reporting tools, and backend services.",
    technologies: ["React.js", "React Native", "Node.js", "PostgreSQL"],
  },
  {
    id: 5,
    title: "Web Developer Workshop Instructor",
    company: "University of Mataram",
    period: "September 2022",
    description:
      "Delivered web development training and mentoring sessions covering frontend, backend, databases, and modern web development practices.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
  },
  {
    id: 6,
    title: "Full Stack Web Developer Intern",
    company: "Binar Academy (MSIB)",
    period: "February 2022 - July 2022",
    description:
      "Developed a second-hand marketplace platform while learning full-stack development, Agile methodology, Git collaboration, and software engineering best practices.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
  },
];

export const education = {
  institution: "University of Mataram",
  degree: "Bachelor Degree in Informatics Engineering",
  period: "2019 - 2024",
};

export const projects = [
  {
    id: 1,
    title: "NTBHub",
    description:
      "A mobile platform connecting communities, businesses, and event organizers across West Nusa Tenggara with real-time updates and seamless user experience.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
    ],
    github: "https://github.com/laluferdianyusuf",
    demo: "https://ntbhub.com/",
    gradient: "from-violet-600 via-purple-600 to-indigo-600",
    icon: "smartphone",
  },
  {
    id: 2,
    title: "Aduanku",
    description:
      "Complaint reporting and case management system enabling citizens to report issues and track resolution progress in real-time.",
    technologies: ["React Native", "Node.js", "PostgreSQL", "Express.js"],
    github: "https://github.com/laluferdianyusuf",
    demo: "#",
    gradient: "from-rose-600 via-pink-600 to-fuchsia-600",
    icon: "message-square",
  },
  {
    id: 3,
    title: "PEKA Listrik",
    description:
      "Mobile application for electrical monitoring and management, published on Google Play Store for PT PLN (Persero).",
    technologies: ["React Native", "Node.js", "PostgreSQL"],
    github: "https://github.com/laluferdianyusuf",
    demo: "#",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    icon: "zap",
  },
  {
    id: 4,
    title: "Tivocy",
    description:
      "Vendor monitoring platform with dashboard systems, reporting tools, and backend services for PT PLN (Persero).",
    technologies: ["React.js", "React Native", "Node.js", "PostgreSQL"],
    github: "https://github.com/laluferdianyusuf",
    demo: "#",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    icon: "bar-chart",
  },
  {
    id: 5,
    title: "Personal Portfolio",
    description:
      "Modern, responsive portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion showcasing professional work.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/laluferdianyusuf",
    demo: "#",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    icon: "globe",
  },
];

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "React Native", category: "Mobile" },
  { name: "Expo", category: "Mobile" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Git", category: "Tools" },
  { name: "REST API", category: "Backend" },
  { name: "Redux", category: "State" },
  { name: "Figma", category: "Design" },
  { name: "Postman", category: "Tools" },
];

export const aboutParagraphs = [
  "Software Developer with more than 3 years of experience in designing, developing, and maintaining web and mobile applications. Experienced in end-to-end software development, including frontend development, backend services, database design, API integration, testing, deployment, and system maintenance.",
  "Proficient in JavaScript, TypeScript, React.js, Next.js, React Native, Expo, Node.js, Express.js, PostgreSQL, MySQL, SQLite, Git, and RESTful API development.",
  "Contributed to multiple projects across government, private sector, startups, and non-profit organizations, including PT PLN (Persero), Transformasi Perempuan Dotcom, PT Inspira Internusa, and freelance engagements.",
  "Successfully delivered production-ready applications, developed scalable digital solutions, published mobile applications on Google Play Store, and collaborated with cross-functional teams to create impactful products.",
];
