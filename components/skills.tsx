"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skillCategories = [
  {
    title: "AI & Agentic AI",
    color: "primary",
    skills: ["Generative AI", "Agentic AI", "RAG", "LLM APIs", "LangChain", "LangGraph", "Semantic Kernel", "MCP", "A2A", "HITL", "Prompt Engineering", "Agent Memory", "LangSmith", "RAGAS"],
  },
  {
    title: "Backend Development",
    color: "accent",
    skills: [".NET Core", "ASP.NET Core", "C#", "EF Core", "ADO.NET", "LINQ", "REST APIs", "GraphQL", "Python", "FastAPI", "Node.js", "Microservices", "JWT", "OAuth 2.0"],
  },
  {
    title: "Frontend Development",
    color: "chart-3",
    skills: ["React", "Next.js", "Angular", "Blazor", "JavaScript", "TypeScript", "React Native", "HTML", "CSS", "Tailwind CSS", "Redux"],
  },
  {
    title: "Cloud & DevOps",
    color: "chart-4",
    skills: ["Microsoft Azure", "Azure OpenAI", "AI Foundry", "AWS", "GCP", "Azure Functions", "Logic Apps", "Event Grid", "Azure Storage", "Azure Active Directory", "Google Cloud Identity", "Docker", "Terraform", "Azure DevOps", "CI/CD", "GitHub", "Vercel"],
  },
  {
    title: "Data & Databases",
    color: "chart-5",
    skills: ["MS SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Oracle", "T-SQL", "Azure SQL", "Neon DB", "Redis", "ChromaDB", "Vector Databases", "Embeddings", "Hybrid Search", "Query Optimization"],
  },
  {
    title: "Engineering Practices",
    color: "chart-2",
    skills: ["Clean Architecture", "SOLID", "TDD", "NUnit", "xUnit", "Agile", "System Design", "Code Reviews", "Technical Leadership", "Stakeholder Communication"],
  },
  {
    title: "Additional Technologies",
    color: "chart-2",
    skills: ["Windows Service", "List & Label"],
  },
  {
    title: "Soft Skills",
    color: "chart-1",
    skills: ["Problem Solving", "Team Collaboration", "Technical Leadership", "Communication", "Mentoring", "Agile Methodology", "Critical Thinking", "Time Management"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-blue-400">
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="bg-[#3a3a3a] border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-cyan-400">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: `var(--color-${category.color})`,
                      }}
                    />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="bg-[#4a5568] text-white/90 border-white/20 hover:bg-[#5a6578] transition-colors text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
