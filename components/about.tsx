export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-blue-400">
            About Me
          </h2>
          <div className="space-y-6">
            <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
              I'm an AI software engineer specializing in{" "}
              <span className="text-white font-semibold">Generative AI</span>,{" "}
              <span className="text-white font-semibold">Agentic AI</span>,{" "}
              <span className="text-white font-semibold">RAG</span>, and{" "}
              <span className="text-white font-semibold">full-stack cloud development</span>. I build intelligent,
              production-ready systems that combine enterprise software engineering with modern AI orchestration.
            </p>
            <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
              I am completing my{" "}
              <span className="text-white font-semibold">
                Master's in Data Analytics and AI
              </span>{" "}
              at the University of Tasmania, strengthening my expertise in data analytics and artificial intelligence.
            </p>
            <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
              With <span className="text-white font-semibold">5+ years of professional experience</span>, I have
              delivered enterprise applications, database solutions, APIs, microservices, event-driven workflows,
              and cloud-native systems across multiple organizations. I have hands-on experience with{" "}
              <span className="text-white font-semibold">Microsoft Azure, distributed architectures, LangChain,
              LangGraph, vector databases, and multi-agent orchestration</span>.
            </p>
            <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
              I care about{" "}
              <span className="text-white font-semibold">clean architecture</span>,{" "}
              <span className="text-white font-semibold">technical leadership</span>,{" "}
              <span className="text-white font-semibold">AI observability and guardrails</span>, and{" "}
              <span className="text-white font-semibold">continuous learning</span>. My goal is to turn complex
              requirements into reliable, maintainable, and measurable solutions.
            </p>
            <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
              When I'm not coding, you'll find me exploring the latest developments in{" "}
              <span className="text-white font-semibold">AI and machine learning</span>, contributing to 
              open-source projects, or sharing my knowledge through technical blogs and community events. 
              I'm always excited to collaborate on challenging projects that push the boundaries of what's possible 
              with technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
