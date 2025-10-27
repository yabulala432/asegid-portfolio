"use client"

import { useState } from "react"

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      title: "Home Automation System",
      description: "Research project exploring IoT and smart home technologies for automated control and monitoring.",
      tags: ["IoT", "Smart Home", "Automation", "Research"],
      icon: "🏠",
      color: "from-primary to-blue-500",
    },
    {
      title: "Network Infrastructure Setup",
      description:
        "Designed and configured enterprise-level network infrastructure with switching and routing protocols.",
      tags: ["Networking", "Cisco", "Infrastructure", "Configuration"],
      icon: "🌐",
      color: "from-accent to-purple-500",
    },
    {
      title: "System Troubleshooting & Maintenance",
      description:
        "Comprehensive IT support including hardware diagnostics, software installation, and system optimization.",
      tags: ["IT Support", "Troubleshooting", "Maintenance", "Hardware"],
      icon: "🔧",
      color: "from-secondary to-cyan-500",
    },
    {
      title: "IT Infrastructure Documentation",
      description: "Created detailed documentation for network systems, configurations, and best practices.",
      tags: ["Documentation", "Best Practices", "IT Ops", "Knowledge Base"],
      icon: "📋",
      color: "from-primary to-pink-500",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/30 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Projects & Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`group p-8 rounded-xl border border-border/50 bg-background/50 backdrop-blur-sm transition-all duration-300 transform ${
                hoveredProject === index ? "scale-105 border-primary/50 shadow-xl shadow-primary/20" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-5xl">{project.icon}</span>
                <div
                  className={`w-1 h-12 bg-gradient-to-b ${project.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}
                />
              </div>

              <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-foreground/70 mb-6 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 text-sm rounded-full bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
