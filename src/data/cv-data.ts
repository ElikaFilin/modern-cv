export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other';
}

export const cvData = {
  personal: {
    name: "Elika Filin",
    title: "Senior Software Engineer",
    email: "elika.filin@gmail.com",
    phone: "+380931492290",
    location: "Ukraine",
    linkedin: "Link", // Placeholder as per original CV
    telegram: "@elika01",
    photo: "/profile-photo.jpg",
    about: "Senior Software Engineer with 7+ years of experience in full-stack development. specialized in building high-performance web and desktop applications using React, Electron, and Node.js. Proven track record of delivering complex solutions from architecture to deployment."
  },
  experience: [
    {
      id: 1,
      company: "Pixels Matter",
      role: "Software TypeScript Engineer",
      period: "June 2021 – September 2025",
      description: [
        "Created Electron apps from scratch with auto-update functionality for MacOS, Windows, and Linux.",
        "Set up GitHub Actions for CI/CD, including notarizing, signing, and publishing applications.",
        "Architected and developed complex solutions including real-time chat systems, comprehensive analytics dashboards, and custom CMS platforms.",
        "Optimized web application performance and server response times, significantly enhancing user experience and system throughput.",
        "Implemented intelligent network connectivity logic to prioritize WiFi over cellular networks, optimizing data usage.",
        "Designed complex responsive layouts combining menu, news, chat, and reviews/feedback.",
        "Introduced statistic dashboards with charts, formulas, filters, searching, and CSV export.",
        "Implemented infinity scroll with smooth animation for seamless data loading.",
        "Configured development environment: Husky, Prettier, ESLint, TSConfig, and Webpack/Vite.",
        "Collaborated cross-functionally with developers, QA, designers, and product managers.",
        "Mentored team members and conducted code reviews to ensure high code quality."
      ]
    },
    {
      id: 2,
      company: "Yojji",
      role: "Full Stack Developer",
      period: "May 2019 – June 2021",
      description: [
        "Developed multi-tenancy architecture serving multiple organizations from a single instance.",
        "Designed and implemented scalable backend services using Nest.js with validation, guards, and interceptors.",
        "Set up WebSocket connections for real-time data transfer and updates.",
        "Optimized database queries and created migrations for extending app functionality.",
        "Injected Google OAuth sign-in and registration flows with robust validation.",
        "Created comprehensive dashboard pages with interactive charts and statistics.",
        "Implemented 3DSecure payment integration and shopping cart functionality.",
        "Migrated legacy codebases to modern TypeScript versions.",
        "Developed mobile applications using Ionic framework and Vue.js."
      ]
    }
  ],
  skills: [
    // Frontend
    { name: "React.js", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "Vue.js", category: "Frontend" },
    { name: "Electron.js", category: "Frontend" },
    { name: "Redux / RTK", category: "Frontend" },
    { name: "Next.js", category: "Frontend" }, // Suggested
    { name: "Tailwind CSS", category: "Frontend" }, // Suggested
    { name: "SCSS", category: "Frontend" },
    { name: "Material UI", category: "Frontend" },
    { name: "Framer Motion", category: "Frontend" },
    
    // Backend
    { name: "Node.js", category: "Backend" },
    { name: "Nest.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "GraphQL", category: "Backend" }, // Suggested
    { name: "PostgreSQL", category: "Backend" },
    { name: "MySQL", category: "Backend" },
    { name: "Socket.io", category: "Backend" },
    { name: "Docker", category: "Backend" },
    { name: "AWS", category: "Backend" },

    // Tools & Testing
    { name: "Git / GitHub", category: "Tools" },
    { name: "Jest", category: "Tools" },
    { name: "Playwright", category: "Tools" }, // Suggested
    { name: "Webpack / Vite", category: "Tools" },
    { name: "Figma", category: "Tools" },
    { name: "CI/CD (GitHub Actions)", category: "Tools" }
  ] as Skill[],
  projects: [
    {
      name: "Electron App with Auto-Update",
      description: "A cross-platform desktop application built with Electron.js. Implemented a robust auto-update system, native OS integrations, and a complex responsive layout.",
      technologies: ["Electron", "React", "Node.js", "GitHub Actions"]
    },
    {
      name: "Real-time Analytics Dashboard",
      description: "Interactive dashboard for visualizing complex datasets. Features include real-time data updates via WebSockets, custom filtering, and export capabilities.",
      technologies: ["React", "D3.js", "WebSockets", "TypeScript"]
    },
    {
      name: "IoT Device Manager",
      description: "Web application for monitoring and controlling IoT devices. Integrated with AWS IoT Core and provided real-time status updates and remote control functionality.",
      technologies: ["Vue.js", "AWS", "MQTT", "Node.js"]
    }
  ],
  resumeUrl: "/cv.pdf"
};

