"use client"

import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(to bottom, #14141e, #1a1a2e)" }}>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Profile Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-chart-3 rounded-full blur-2xl opacity-30" />
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl bg-white flex items-center justify-center">
                  <Image
                    src="/profile.jpg"
                    alt="Shammi Parussella"
                    fill
                    sizes="(max-width: 768px) 192px, 224px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-balance">
              <span className="text-yellow-400">Shammi Parussella</span>
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground font-light">
              AI Software Engineer | Full-Stack & Agentic AI Engineer
            </p>
          </div>

          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            AI software engineer with <span className="text-primary font-semibold">5+ years</span> of experience
            across <span className="text-white font-semibold">.NET, cloud-native development, and full-stack engineering</span>,
            specializing in RAG systems and agentic AI.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Melbourne, Australia</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent" />
              <span>+61 459497554</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-chart-3" />
              <span>shammirasadika123@gmail.com</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0">
              <a href="#get-in-touch">
                Get In Touch
                <span className="ml-2">↓</span>
              </a>
            </Button>
            <Button asChild size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white border-0">
              <a href="#chat-with-ai">
                <span className="mr-2">💬</span>
                Chat with My AI
              </a>
            </Button>
            <Button asChild size="lg" className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 text-white border-0">
              <a href="https://github.com/shammirasadika" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-800 hover:to-blue-900 text-white border-0">
              <a
                href="https://www.linkedin.com/in/shammi-parussella"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
