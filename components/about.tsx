export default function About() {
  return (
    <section className="py-20 px-4 bg-card/30 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-in-left">
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm a Computer Engineer from Microlink Information Technology College with a strong
              foundation in IT infrastructure, networking, and system administration.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My passion lies in implementing innovative technology solutions and maintaining robust network systems.
              I'm eager to contribute my technical expertise to organizations that value innovation and excellence.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              With certifications in Cisco Networking Academy courses and hands-on experience in troubleshooting and
              system configuration, I'm ready to make a meaningful impact in the IT industry.
            </p>
          </div>

          <div className="space-y-4 animate-slide-in-right">
            <div className="p-6 bg-background rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <h3 className="text-primary font-semibold mb-2">🎓 Education</h3>
              <p className="text-foreground/80">Bachelor's Degree in Computer Engineering</p>
              <p className="text-sm text-foreground/60">Microlink IT College • 2021</p>
              <p className="text-sm text-foreground/60">CGPA: 3.01</p>
            </div>

            <div className="p-6 bg-background rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <h3 className="text-accent font-semibold mb-2">🏆 Certifications</h3>
              <p className="text-foreground/80 text-sm">Cisco Networking Academy</p>
              <ul className="text-sm text-foreground/60 mt-2 space-y-1">
                <li>• Introduction to Networking</li>
                <li>• Switching, Routing & Wireless</li>
              </ul>
            </div>

            <div className="p-6 bg-background rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
              <h3 className="text-primary font-semibold mb-2">🔬 Research</h3>
              <p className="text-foreground/80 text-sm">Home Automation Systems</p>
              <p className="text-sm text-foreground/60 mt-2">Exploring IoT and smart home technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
