import {
  Award,
  Briefcase,
  CalendarDays,
  Download,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { experiences } from "@/lib/experience-data"

const qualifications = [
  {
    title: "Master of Information Technology and Systems",
    institution: "University of Tasmania, Australia",
    detail: "2026 · Focus on Data Analytics and Artificial Intelligence",
    icon: GraduationCap,
  },
  {
    title: "Bachelor of Science in Information Technology",
    institution: "Sri Lanka Institute of Information Technology",
    detail: "2016 – 2020",
    icon: GraduationCap,
  },
  {
    title: "Positive ACS Skills Assessment",
    institution: "Australian Computer Society",
    detail: "Occupation assessed: Software Engineer · 2026",
    icon: Award,
  },
]

const resumes = [
  {
    title: "AI Software Engineer Resume",
    description: "AI, RAG, agentic systems, cloud engineering, and full-stack experience.",
    href: "/resumes/shammi-parussella-ai-software-engineer.pdf",
  },
  {
    title: ".NET Full-Stack Software Engineer Resume",
    description: ".NET, Azure, API engineering, databases, and modern frontend experience.",
    href: "/resumes/shammi-parussella-ai-software-engineer.pdf",
  },
]

export default function WorkPage() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-16">
      <header className="mb-14 text-center">
        <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
          Professional Experience &amp; Qualifications
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Enterprise software engineering, .NET full-stack development, and applied AI experience.
        </p>
      </header>

      <section aria-labelledby="experience-heading" className="mb-16">
        <h2 id="experience-heading" className="mb-8 flex items-center gap-3 text-2xl font-semibold">
          <Briefcase aria-hidden="true" className="h-6 w-6 text-cyan-400" />
          Professional Experience
        </h2>
        <ol className="relative ml-2 space-y-8 border-s border-border/70 pl-6 sm:pl-8">
          {experiences.map((experience) => (
            <li key={`${experience.company}-${experience.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-5 h-3.5 w-3.5 rounded-full border-2 border-background bg-cyan-400 ring-2 ring-cyan-400/20 sm:-left-[41px]"
              />
              <Card className="border-border/60 bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg motion-reduce:transition-none">
                <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <CardTitle className="text-lg text-cyan-300">{experience.title}</CardTitle>
                    {experience.companyUrl === "#" ? (
                      <p className="mt-1 text-muted-foreground">{experience.company}</p>
                    ) : (
                      <a
                        className="mt-1 inline-block text-muted-foreground transition-colors hover:text-cyan-300 hover:underline"
                        href={experience.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {experience.company}
                      </a>
                    )}
                  </div>
                  <Badge variant="outline" className="w-fit shrink-0 gap-1.5 text-xs">
                    <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
                    {experience.period}
                  </Badge>
                </CardHeader>
                <CardContent>
                  {experience.location && (
                    <p className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin aria-hidden="true" className="h-4 w-4" />
                      {experience.location}
                    </p>
                  )}
                  <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {experience.description.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-cyan-300" aria-hidden="true">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <Badge key={technology} variant="secondary" className="text-xs">
                        {technology}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="qualifications-heading" className="mb-16">
        <h2 id="qualifications-heading" className="mb-6 text-2xl font-semibold">
          Education &amp; Professional Credentials
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {qualifications.map((qualification) => {
            const Icon = qualification.icon
            return (
              <Card key={qualification.title} className="border-border/60 bg-card">
                <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <div className="space-y-1">
                    <CardTitle className="text-base">{qualification.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{qualification.institution}</p>
                    <p className="text-sm text-muted-foreground">{qualification.detail}</p>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="resume-heading">
        <h2 id="resume-heading" className="mb-6 text-2xl font-semibold">
          Resume Downloads
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {resumes.map((resume) => (
            <Card key={resume.title} className="border-border/60 bg-card">
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                <FileText aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                <div className="space-y-1">
                  <CardTitle className="text-base">{resume.title}</CardTitle>
                  <p className="text-sm leading-relaxed text-muted-foreground">{resume.description}</p>
                </div>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline">
                  <a href={resume.href} download>
                    <Download aria-hidden="true" className="mr-2 h-4 w-4" />
                    Download PDF
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}
