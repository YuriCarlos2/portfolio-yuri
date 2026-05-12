import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Code2, Database, Zap } from "lucide-react";

export default function Home() {
  const projects = [
    {
      title: "Spotify Backoffice",
      description: "API REST completa com gerenciador de bandas e álbuns. Implementei endpoints CRUD, validações com Zod, interface dark mode estilo Spotify e modais interativos. Projeto pronto para produção com TypeScript e tratamento robusto de erros.",
      technologies: ["Next.js", "TypeScript", "Zod", "React Hot Toast", "TailwindCSS"],
      link: "https://github.com/YuriCarlos2/spotify-backoffice",
      status: "Concluído",
    },
    {
      title: "Projeto 2",
      description: "Descrição do seu segundo projeto. Destaque para as principais features e impacto.",
      technologies: ["Next.js", "Node.js", "MongoDB"],
      link: "#",
      status: "Em Desenvolvimento",
    },
    {
      title: "Projeto 3",
      description: "Descrição do seu terceiro projeto. Resultados alcançados e tecnologias envolvidas.",
      technologies: ["React", "MySQL", "Express"],
      link: "#",
      status: "Em Desenvolvimento",
    },
  ];

  const skills = [
    {
      category: "Frontend",
      icon: <Code2 className="w-6 h-6" />,
      items: ["React", "TypeScript", "TailwindCSS", "Next.js", "HTML/CSS", "JavaScript"],
    },
    {
      category: "Backend",
      icon: <Database className="w-6 h-6" />,
      items: ["Node.js", "Express", "MySQL", "MongoDB", "Prisma", "Docker"],
    },
    {
      category: "Ferramentas",
      icon: <Zap className="w-6 h-6" />,
      items: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Linux"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Coluna Esquerda - Texto */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-accent font-semibold text-sm tracking-wide uppercase">
                  Bem-vindo ao meu portfólio
                </p>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Yuri Carlos
                </h1>
                <p className="text-xl text-muted-foreground">
                  Desenvolvedor Full Stack em Formação
                </p>
              </div>

              <p className="text-lg text-foreground leading-relaxed max-w-lg">
                Apaixonado por criar experiências web modernas e eficientes. Atualmente aprofundando conhecimentos em um curso abrangente de Full Stack Web com as tecnologias mais recentes do mercado.
              </p>

              <div className="flex gap-4 pt-4">
                <a href="#projetos">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Ver Projetos
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
                <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-border text-foreground hover:bg-secondary">
                    Baixar Currículo
                  </Button>
                </a>
              </div>
            </div>

            {/* Coluna Direita - Sidebar com Info */}
            <div className="space-y-8">
              <Card className="p-6 border border-border bg-secondary">
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-4">
                  Sobre Mim
                </h3>
                <p className="text-foreground leading-relaxed mb-4">
                  Estudante dedicado com foco em desenvolvimento web Full Stack. Buscando aplicar e expandir minhas habilidades em um ambiente profissional dinâmico.
                </p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Localização</p>
                    <p className="text-foreground font-medium">Brasil</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Disponibilidade</p>
                    <p className="text-foreground font-medium">Aberto a Oportunidades</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border border-border bg-secondary">
                <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-4">
                  Estatísticas
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-foreground">106</p>
                    <p className="text-sm text-muted-foreground">Horas de Curso</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">629</p>
                    <p className="text-sm text-muted-foreground">Aulas Assistidas</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Seção de Habilidades */}
        <section id="habilidades" className="bg-secondary py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-2">Habilidades Técnicas</h2>
              <div className="w-16 h-1 bg-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skills.map((skill) => (
                <Card key={skill.category} className="p-8 border border-border hover:border-accent transition-colors">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-accent">{skill.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground">{skill.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 bg-background text-foreground text-sm rounded border border-border"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Seção de Projetos */}
        <section id="projetos" className="container mx-auto px-4 py-20">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-2">Projetos em Destaque</h2>
            <div className="w-16 h-1 bg-accent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="p-8 border border-border hover:border-accent hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-foreground leading-relaxed mb-4">{project.description}</p>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Tecnologias
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-xs bg-secondary px-2 py-1 rounded text-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a href={project.link} className="inline-flex items-center text-accent hover:text-accent/80 font-semibold transition-colors">
                  Ver Projeto
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Card>
            ))}
          </div>
        </section>

        {/* Seção de Contato */}
        <section id="contato" className="bg-secondary py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Vamos Conversar?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Estou sempre aberto a novas oportunidades, projetos interessantes e conversas sobre desenvolvimento web.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:yuricarlos023@gmail.com">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Enviar Email
                  </Button>
                </a>
                <a href="https://www.linkedin.com/in/yuri-carlos-a78900227/" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-border text-foreground hover:bg-background">
                    Conectar no LinkedIn
                  </Button>
                </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
