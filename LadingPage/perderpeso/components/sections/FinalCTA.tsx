export function FinalCTA() {
  return (
    <section className="py-24 bg-brand-blue">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Texto */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Comece sua transformação hoje
        </h2>

        <p className="text-lg md:text-xl text-black-100 mb-12 leading-relaxed">
          O seu futuro mais saudável agradece. Dê o primeiro passo agora e
          descubra como emagrecer sem sofrimento, dietas malucas ou culpa.
        </p>

        {/* CTA */}
        <a
          href="#"
          className="inline-flex items-center justify-center rounded-full bg-blue-500 px-10 py-5 text-lg font-bold text-white shadow-lg hover:bg-blue-700 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          BAIXAR O GUIA COMPLETO AGORA
        </a>
      </div>
    </section>
  );
}