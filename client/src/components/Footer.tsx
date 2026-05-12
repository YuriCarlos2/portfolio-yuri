export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Sobre</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Desenvolvedor Full Stack em formação, apaixonado por criar experiências web modernas e eficientes.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#sobre" className="text-muted-foreground hover:text-accent transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#projetos" className="text-muted-foreground hover:text-accent transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#habilidades" className="text-muted-foreground hover:text-accent transition-colors">
                  Habilidades
                </a>
              </li>
              <li>
                <a href="#contato" className="text-muted-foreground hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contato</h3>
            <p className="text-muted-foreground text-sm mb-2">Email: yuricarlos023@gmail.com</p>
            <p className="text-muted-foreground text-sm mb-2">Tel: (31) 97192-2312</p>
            <p className="text-muted-foreground text-sm">
              Disponível para oportunidades e colaborações
            </p>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-muted-foreground text-sm">
            © {currentYear} Yuri Carlos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
