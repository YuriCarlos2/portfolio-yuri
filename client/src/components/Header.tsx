import { Link } from "wouter";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between">
        {/* Logo/Nome */}
        <Link href="/">
          <a className="text-2xl font-bold text-foreground hover:text-accent transition-colors">
            Yuri Carlos
          </a>
        </Link>

        {/* Navegação e Redes Sociais */}
        <nav className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#sobre" className="text-foreground hover:text-accent transition-colors">
              Sobre
            </a>
            <a href="#projetos" className="text-foreground hover:text-accent transition-colors">
              Projetos
            </a>
            <a href="#habilidades" className="text-foreground hover:text-accent transition-colors">
              Habilidades
            </a>
            <a href="#contato" className="text-foreground hover:text-accent transition-colors">
              Contato
            </a>
          </div>

          {/* Ícones de Redes Sociais */}
          <div className="flex gap-4">
            <a
              href="https://github.com/YuriCarlos2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/yuri-carlos-a78900227/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:yuricarlos023@gmail.com"
              className="text-foreground hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
