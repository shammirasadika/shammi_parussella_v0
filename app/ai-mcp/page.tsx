import Link from "next/link"
import {
  ArrowUpRight,
  BrainCircuit,
  Cable,
  CircleDot,
  Database,
  GitBranch,
  Search,
  ShieldCheck,
  UserRoundCheck,
  Workflow,
  Warehouse,
  Zap,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const projects = [
  {
    title: "AI Digital Twin",
    status: "Implemented · Live",
    statusClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    icon: BrainCircuit,
    description:
      "A context-aware professional assistant using retrieval-augmented generation. It retrieves relevant profile information through Upstash Vector semantic search and uses Groq LLM integration to produce grounded responses.",
    technologies: ["RAG", "Semantic Search", "Upstash Vector", "Groq", "Next.js", "TypeScript"],
    href: "https://digital-twin-vert-nu.vercel.app/",
    external: true,
    linkText: "Open live Digital Twin",
  },
  {
    title: "Model Context Protocol (MCP)",
    status: "Interactive protocol demo",
    statusClass: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    icon: Cable,
    description:
      "Showcases MCP client-server concepts, HTTP endpoint configurations, JSON-RPC 2.0 tool-call payloads, and examples of external data integrations. The demo buttons return local sample outputs; they do not make live MCP requests.",
    technologies: ["MCP", "JSON-RPC 2.0", "HTTP", "Tool Calling", "External Integration Examples"],
    href: "/mcp-demo",
    external: false,
    linkText: "Explore MCP demo",
  },
  {
    title: "CXWarehouse AI",
    status: "In Development",
    statusClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    icon: Warehouse,
    description:
      "An upcoming agentic warehouse and supply-chain management platform. The planned architecture combines multi-agent orchestration, event-driven automation, and human-in-the-loop approvals; these capabilities are in development, not yet available as a live demo.",
    technologies: [
      "LangChain",
      "LangGraph",
      "Multi-Agent Orchestration",
      "FastAPI",
      ".NET 10",
      "React",
      "PostgreSQL",
      "Event-Driven Automation",
      "HITL Approvals",
    ],
    href: null,
    external: false,
    linkText: "",
  },
]

const capabilities = [
  {
    title: "LLM Integration",
    icon: BrainCircuit,
    status: "Implemented",
    statusClass: "text-emerald-400",
    description: "Groq LLM integration powers context-grounded responses in the Digital Twin.",
  },
  {
    title: "Retrieval-Augmented Generation (RAG)",
    icon: Database,
    status: "Implemented",
    statusClass: "text-emerald-400",
    description: "The Digital Twin retrieves profile context from Upstash Vector before generating answers.",
  },
  {
    title: "Semantic and Hybrid Search",
    icon: Search,
    status: "Semantic implemented · Hybrid in development",
    statusClass: "text-cyan-300",
    description: "Semantic retrieval is used by the Digital Twin; hybrid retrieval is being developed for agentic projects.",
  },
  {
    title: "Multi-Agent Orchestration",
    icon: GitBranch,
    status: "In development",
    statusClass: "text-amber-300",
    description: "LangChain and LangGraph orchestration is planned for CXWarehouse AI and is not presented as a shipped feature.",
  },
  {
    title: "MCP and Function Calling",
    icon: Cable,
    status: "Protocol demo · Outputs simulated",
    statusClass: "text-cyan-300",
    description: "The MCP page presents server configuration and JSON-RPC examples; its interactive tool results are generated locally.",
  },
  {
    title: "Human-in-the-Loop Workflows",
    icon: UserRoundCheck,
    status: "Professional project experience",
    statusClass: "text-emerald-400",
    description: "Human escalation workflows were part of the GetMee Chat AI Agent project.",
  },
  {
    title: "AI Guardrails and Evaluation",
    icon: ShieldCheck,
    status: "In development",
    statusClass: "text-amber-300",
    description: "Guardrails and evaluation are part of the AgentFlow AI development scope, not a feature of this portfolio demo.",
  },
  {
    title: "Event-Driven Automation",
    icon: Workflow,
    status: "Professional project experience",
    statusClass: "text-emerald-400",
    description: "Azure Functions, Logic Apps, and Event Grid workflows were delivered for the InventoLink project.",
  },
]

export default function AIMCPPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
        <Badge variant="outline" className="border-cyan-500/30 text-cyan-300">
          AI Software Engineer · Agentic AI Engineer · Full-Stack Engineer
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Agentic AI &amp; Intelligent Automation
        </h1>
        <p className="text-muted-foreground">
          Applied AI engineering, MCP integrations, and enterprise software experience—with
          delivered capabilities clearly separated from work in development.
        </p>
      </header>

      <section aria-labelledby="projects-heading" className="mb-16">
        <div className="mb-6">
          <h2 id="projects-heading" className="text-2xl font-semibold text-cyan-400">
            Featured Projects
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Live work, an interactive protocol demonstration, and a project in development.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <Card
                key={project.title}
                className="flex h-full flex-col border-border/50 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg motion-reduce:transition-none"
              >
                <CardHeader>
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 p-2.5 text-cyan-300">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className={project.statusClass}>
                      {project.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <Badge key={technology} variant="secondary" className="text-xs">
                        {technology}
                      </Badge>
                    ))}
                  </div>
                  {project.href && (
                    <Button asChild variant="outline" className="w-full">
                      {project.external ? (
                        <a href={project.href} target="_blank" rel="noopener noreferrer">
                          {project.linkText}
                          <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
                        </a>
                      ) : (
                        <Link href={project.href}>
                          {project.linkText}
                          <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
                        </Link>
                      )}
                    </Button>
                  )}
                  {!project.href && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap aria-hidden="true" className="h-4 w-4 text-amber-300" />
                      No public demo yet
                    </p>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="capabilities-heading">
        <div className="mb-6">
          <h2 id="capabilities-heading" className="text-2xl font-semibold text-cyan-400">
            AI Engineering Capabilities
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Status labels distinguish implemented work, professional project experience, demonstrations, and active development.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => {
            const Icon = capability.icon
            return (
              <Card key={capability.title} className="border-border/50 bg-card">
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-300" />
                    <CardTitle className="text-base">{capability.title}</CardTitle>
                  </div>
                  <p className={`flex items-center gap-1.5 text-xs font-medium ${capability.statusClass}`}>
                    <CircleDot aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    {capability.status}
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </main>
  )
}
