export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          
          <span className="text-xl font-extrabold tracking-tight text-brand-blue uppercase">
            Método 30 Dias
          </span>
        </div>

        {/* Navegação */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-gray">
          <a href="#home" className="hover:text-brand-blue transition">
             HOME
          </a>
          <a href="#motivação" className="hover:text-brand-blue transition">
           MOTIVAÇÃO
          </a>
          <a href="#como-funciona" className="hover:text-brand-blue transition">
            COMO FUNCIONA
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#cta"
          className="bg-brand-blue text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-800 transition-colors"
        >
          Baixar Guia Agora
        </a>
      </div>
    </header>
  );
}