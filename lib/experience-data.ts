type Experience = {
  title: string
  company: string
  companyUrl: string
  location?: string
  period: string
  description: string[]
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    title: "Software Engineer",
    company: "Ausbiz Consulting",
    companyUrl: "https://www.ausbizconsulting.com.au/",
    location: "Australia",
    period: "September 2025 – May 2026",
    description: [
      "Collaborated with cross-functional teams to deliver project requirements and technical solutions in Agile environments.",
      "Contributed to sprint planning, development discussions, and Agile retrospectives.",
      "Implemented AI-powered features using RAG, Python, and Next.js.",
      "Supported frontend and backend development using Python, Node.js, and Next.js.",
      "Supported CI/CD pipelines and application deployment processes.",
    ],
    technologies: ["Python", "Next.js", "Node.js", "PostgreSQL", "RAG", "LLM", "GitHub Copilot", "Claude"],
  },
  {
    title: "Technical Consultant",
    company: "CONIFS Global",
    companyUrl: "https://www.conifs.com",
    location: undefined,
    period: "May 2023 – May 2024",
    description: [
      "Designed and maintained database structures to support performance and scalability.",
      "Identified and resolved SQL performance issues to optimize query execution.",
      "Implemented Azure Functions, Logic Apps, and Event Grid workflows, improving workflow automation efficiency by 40%.",
      "Coordinated with internal teams to identify technical needs and develop solutions.",
      "Delivered training sessions on new systems for client staff.",
    ],
    technologies: [".NET Core", "ASP.NET", "Azure SQL", "Azure Functions", "Azure Logic Apps", "Azure Event Grid", "Azure Storage", "React Native", "EF Core", "MS SQL Server", "Azure DevOps", "Azure AD", "Angular"],
  },
  {
    title: "Associate Software Engineer",
    company: "Acentura",
    companyUrl: "https://www.acentura.com",
    location: undefined,
    period: "April 2022 – May 2023",
    description: [
      "Developed and maintained software systems to improve application performance and reliability.",
      "Designed standard operating procedures to improve development consistency and efficiency.",
      "Implemented enterprise application features and database components to support business operations and system reliability.",
      "Implemented optimized T-SQL queries and stored procedures, reducing query execution time by approximately 30%.",
      "Designed data models and visual diagrams to represent system architecture and database relationships.",
    ],
    technologies: [".NET Core", "MAUI", "MS SQL", "SQLite", "EF", "jQuery", "JavaScript"],
  },
  {
    title: "Software Engineer",
    company: "DMS Software Engineering",
    companyUrl: "https://www.dms.lk",
    location: undefined,
    period: "February 2021 – April 2022",
    description: [
      "Developed a new software product from the ground up.",
      "Implemented and enhanced enterprise applications in collaboration with cross-functional development teams.",
      "Improved application stability and operational efficiency through system maintenance and performance enhancements.",
      "Built advanced T-SQL queries, LINQ operations, and stored procedures for enterprise applications.",
      "Investigated and troubleshot database-related issues and performance bottlenecks.",
    ],
    technologies: [".NET Core", "REST API", ".NET", "MS SQL", "Windows Service", "ASP.NET", "Crystal Reports"],
  },
  {
    title: "Software Engineer",
    company: "Flexiv Micro System",
    companyUrl: "#",
    location: undefined,
    period: "December 2019 – February 2021",
    description: [
      "Developed and maintained application components, stored procedures, and SQL functions.",
      "Supported application troubleshooting, performance improvements, and code reviews.",
    ],
    technologies: ["WCF", ".NET MVC", "ASP.NET", "MS SQL", "ADO.NET", "Crystal Reports"],
  },
]
