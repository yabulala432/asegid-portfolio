"use client"

import { useState } from "react"

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const skillCategories = [
    {
      title: "Networking",
      icon: "🌐",
      skills: ["Network Configuration", "Switching & Routing", "Wireless Essentials", "Network Troubleshooting"],
      color: "from-primary to-blue-500",
    },
    {
      title: "System Administration",
      icon: "⚙️",
      skills: ["Hardware Troubleshooting", "Software Installation", "System Maintenance", "IT Infrastructure"],
      color: "from-accent to-purple-500",
    },
    {
      title: "Technical Skills",
      icon: "💻",
      skills: ["Microsoft Office", "System Configuration", "Network Protocols", "IT Support"],
      color: "from-secondary to-cyan-500",
    },
    {
      title: "Soft Skills",
      icon: "🤝",
      skills: ["Communication", "Team Collaboration", "Problem Solving", "Time Management"],
      color: "from-primary to-pink-500",
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Skills & Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredSkill(category.title)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={`p-8 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 transform hover:scale-105 ${
                hoveredSkill === category.title ? "border-primary/50 shadow-lg shadow-primary/20" : ""
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{category.icon}</span>
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-center gap-3 text-foreground/80 hover:text-foreground transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="mt-12 p-8 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-6 text-primary">🗣️ Languages</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-foreground/80 mb-2">English</p>
              <div className="w-full bg-background rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full" style={{ width: "90%" }} />
              </div>
            </div>
            <div>
              <p className="text-foreground/80 mb-2">Amharic</p>
              <div className="w-full bg-background rounded-full h-2">
                <div className="bg-gradient-to-r from-accent to-primary h-2 rounded-full" style={{ width: "95%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
