export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              Asegid Leweyehu
            </h3>
            <p className="text-foreground/60 text-sm">Computer Engineer | IT Professional</p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-primary transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="tel:+251912630918" className="hover:text-primary transition-colors">
                  +251 912 630 918
                </a>
              </li>
              <li>
                <a href="mailto:asselove4@gmail.com" className="hover:text-primary transition-colors">
                  asselove4@gmail.com
                </a>
              </li>
              <li>Ethiopia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 text-center text-sm text-foreground/60">
          <p>© {currentYear} Asegid Leweyehu. All rights reserved.</p>
          <p className="mt-2">Crafted with passion for technology</p>
        </div>
      </div>
    </footer>
  )
}
