// All facts here match the CV. Change them in both places.
export const cvFile = "/HABIYAREMYE-Adolphe-CV.pdf";

export const caseStudies = [
  {
    id: "gasabo",
    title: "Gasabo District Meeting & Decision Tracking System",
    kind: "Government web platform, team project",
    role: "Full-stack developer, interface and API",
    summary:
      "A platform that follows each district meeting from its agenda and minutes to the decisions made and the actions that come out of them.",
    challenge:
      "The same records are used at District, Sector, Cell and Village level. Each person needs to see only their part, and to know at once what is late or waiting for them.",
    decisions: [
      "Every meeting, decision and action shows its status as a labelled badge, so a long list can be scanned quickly.",
      "Overdue items and items waiting for approval appear at the top of the page, before the list.",
      "Menus and actions change with the user's role, so people are not shown things they cannot do.",
      "A meeting shows whether quorum was met next to the attendance, where the recorder needs it.",
    ],
    result:
      "Secured 60+ REST endpoints with two-factor login and six access roles, and checked the system with 37 automated tests and a 181-case acceptance plan.",
    stack: ["Angular", "React", "TypeScript", "Spring Boot", "PostgreSQL", "Redis"],
    images: [
      { src: "/projects/gasabo-dashboard.jpg", alt: "Dashboard with totals for meetings, decisions, actions and overdue items, and charts of their status", caption: "Dashboard: totals first, then status" },
      { src: "/projects/gasabo-meetings.jpg", alt: "Meetings list with status tabs, search, date filters and status badges on each meeting", caption: "Meetings: status tabs, filters and badges" },
      { src: "/projects/gasabo-actions.jpg", alt: "Actions list with alerts for overdue actions and actions waiting for verification", caption: "Actions: what needs attention comes first" },
    ],
    note: "Screens show test data.",
  },
  {
    id: "rra",
    title: "Tax Advisor Platform, Rwanda Revenue Authority",
    kind: "Government workflow, two portals",
    role: "Software engineering intern, owner of both portals and the API",
    summary:
      "A platform that moves tax advisor registration, document checks, review and certification online.",
    challenge:
      "Applicants and review officers work on the same application but need different things from it: one wants to know where it stands, the other needs to check it and decide.",
    decisions: [
      "Two separate React portals share one API: one for applicants and one for officers.",
      "Application status updates live in both portals, so nobody has to refresh the page.",
      "Approved applicants receive a generated PDF certificate and an email.",
    ],
    result:
      "Built end to end, from the PostgreSQL data model to both interfaces, and deployed on Linux servers with Docker and GitHub Actions.",
    stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Node.js WebSocket", "Docker"],
    images: [],
    note: "This is an internal system, so its screens are not shown here.",
  },
  {
    id: "cellfix",
    title: "Cellfix online shop",
    kind: "E-commerce website",
    role: "Web developer, design to launch",
    summary:
      "An online shop for mobile accessories and phone repairs, with product categories, a cart and order tracking.",
    challenge:
      "The shop sells products and repairs phones. Customers come for one or the other, so both need to be easy to find.",
    decisions: [
      "Repair services and order tracking have their own buttons beside the search box.",
      "Product categories are in the main menu, so browsing does not depend on search.",
      "The shop's phone number stays visible in the header for customers who prefer to call.",
    ],
    result: "Designed, built and launched the site, then kept it updated on a Linux server.",
    stack: [],
    images: [
      { src: "/projects/cellfix.jpg", alt: "Cellfix home page with search, repair services and order tracking buttons, product categories and a promotion banner", caption: "Home page: search, repairs and order tracking together" },
    ],
    liveUrl: "https://cellfix.rw",
  },
];

export const otherProjects = [
  {
    title: "Student Digital Wallet",
    text: "A campus wallet for deposits, transfers by student ID and payments, with hashed PINs, login lockout and CSV and PDF reports.",
    stack: ["C#", "ASP.NET Core 8", "SQL Server", "Angular", "React"],
    codeUrl: "https://github.com/mugisha19/Student-Digital-Wallet-System",
  },
  {
    title: "PMP Exam Platform",
    text: "A backend for quizzes, groups, notifications and analytics, with Redis caching and scheduled email reminders.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery"],
  },
];

export const jobs = [
  {
    title: "Full-Stack Developer (Consultant)",
    company: "NeboTech Ltd",
    dates: "Nov 2026 – Present",
    points: [
      "Design accessible interfaces in English, French and Kinyarwanda, built to WCAG 2.1 AA.",
      "Build Angular and TypeScript frontends against Java/Spring Boot services.",
    ],
  },
  {
    title: "Software Developer",
    company: "AF-IMENA TECHS Company Ltd",
    dates: "Nov 2025 – Sep 2026",
    points: [
      "Built and maintained client web applications and portals with React, TypeScript, Spring Boot and PostgreSQL.",
      "Worked directly with clients and explained technical choices in plain terms.",
      "Ran the Linux servers behind them with Docker, Nginx and CI/CD.",
    ],
  },
  {
    title: "Software Engineering Intern",
    company: "Rwanda Revenue Authority",
    dates: "Apr 2025 – May 2026",
    points: [
      "Took the Tax Advisor platform from business rules to a working system with two React portals.",
      "Prepared and ran use-case and API tests before each release, working in Scrum sprints.",
    ],
  },
  {
    title: "IT Support & Developer",
    company: "BAHO Coffee Company",
    dates: "Jan 2024 – Feb 2025",
    points: [
      "Built a React interface and Tableau dashboards for sales, inventory and operations.",
      "Supported and trained staff, and looked after servers, the office network and backups.",
    ],
  },
  {
    title: "Web Developer",
    company: "Cellfix Company",
    dates: "Jan 2021 – Dec 2023",
    points: ["Designed, built and launched the company's e-commerce website, cellfix.rw."],
  },
];

export const skillGroups = [
  { title: "Interface", items: ["Wireframes and prototypes (Figma)", "User flows and page layout", "Usability testing", "Dashboards and portals", "Responsive design", "Accessibility (WCAG 2.1 AA)", "Multilingual interfaces"] },
  { title: "Frontend", items: ["React", "Angular", "Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Java / Spring Boot", "Node.js", "C# / ASP.NET Core", "Python / FastAPI", "REST APIs"] },
  { title: "Data", items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "Redis", "Tableau"] },
  { title: "Delivery", items: ["Docker", "Nginx", "Linux", "GitHub Actions", "GitLab CI/CD", "JUnit", "Postman"] },
];

export const certificates = [
  { name: "Networking Essentials", by: "Cisco Networking Academy, 2024" },
  { name: "Introduction to Network Operations", by: "Internet Society" },
  { name: "Ultimate Guide to FastAPI and Backend Development", by: "Udemy" },
];
