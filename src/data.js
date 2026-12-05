export const profile = {
  name: "Kier Russel Albania",
  role: "Full stack developer",
  location: "Philippines",
  intro:
    "I build web applications with Laravel, React and TypeScript, from the database schema to the last button state.",
  email: "albaniakier@gmail.com",
  phone: "+63 926 271 1181",
  phoneHref: "tel:+639262711181",
  github: "https://github.com/hackieron",
  linkedin: "https://www.linkedin.com/in/krnalbania/",
};

// Each skill group is also one of the robots in the hero workshop.
export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    accent: "#0F7F6C",
    items: ["React", "TypeScript", "JavaScript"],
    line: "I'm the frontend bot. React, TypeScript and JavaScript are my thing.",
  },
  {
    id: "backend",
    title: "Backend",
    accent: "#D98A12",
    items: ["PHP", "Laravel", "MySQL"],
    line: "Backend bot here. I run on PHP, Laravel and MySQL.",
  },
  {
    id: "tools",
    title: "Tools",
    accent: "#6A5BC9",
    items: ["Git", "Docker", "VS Code", "Postman"],
    line: "Tools bot. Git, Docker, VS Code and Postman keep us shipping.",
  },
];

export const experience = [
  {
    role: "Mid-level web developer",
    company: "National Center for Mental Health",
    dates: "Aug 2024 – present",
    points: [
      "Developed and maintained a full-stack HRIS using Laravel.",
      "Built leave filing and approval, payroll processing and user management modules with role-based access control.",
      "Developed RESTful APIs and integrated responsive frontend components.",
      "Designed and optimized MySQL databases, queries and relationships.",
      "Worked with stakeholders to ship features, resolve issues and improve the system.",
      "Managed source code with Git, including branching and conflict resolution.",
    ],
    tech: ["Laravel", "PHP", "React", "MySQL", "Docker", "REST API", "Git"],
  },
  {
    role: "Backend web developer",
    company: "Pixel8 Web Solutions & Consultancy",
    dates: "Mar 2024 – Jun 2024",
    points: [
      "Developed and maintained RESTful backend APIs in PHP for web application features and business processes.",
      "Wrote and ran PHPUnit test cases to validate API behaviour against business requirements.",
      "Implemented API endpoints from client functional specifications and acceptance scenarios.",
      "Debugged, optimized and maintained backend services to improve performance.",
    ],
    tech: ["PHP CodeIgniter", "Codeception", "Postman / Insomnia", "MySQL", "REST API", "Git"],
  },
];

export const projects = [
  {
    title: "Personal Stuff Tracker",
    description:
      "A household management app for tracking belongings, chores, expenses, groceries and household events in one dashboard.",
    tech: ["Laravel", "React Native", "MySQL", "REST API"],
    status: "In development",
    url: "https://github.com/hackieron/inventory-app",
  },
  {
    title: "DenDB",
    description:
      "An online dental appointment website with automatic service pricing and availability.",
    tech: ["WordPress", "PHP", "HTML + CSS"],
    status: "Completed",
    url: "https://dev-dendb.pantheonsite.io/",
  },
  {
    title: "Student Grading System",
    description:
      "Manages students, subjects, grades and access-controlled academic records, with a teacher leave and approval module.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    status: "Completed",
    url: "https://github.com/hackieron/student_portal",
  },
  {
    title: "Courseer",
    description:
      "A mobile app that recommends college programs to graduating senior high school students, using TF-IDF over a word bank API and an archive of existing programs.",
    tech: ["Kotlin", "XML", "SQLite", "Firebase"],
    status: "Completed",
    url: "https://github.com/hackieron/CourSeerNew",
  },
];
