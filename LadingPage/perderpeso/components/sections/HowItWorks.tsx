import 'material-symbols/outlined.css';

export function HowItWorks() {
  return (
    <section 
    id="como-funciona"
    className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-brand-blue font-bold uppercase tracking-widest text-sm">
            Metodologia
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-4">
            Como Funciona o Método
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
    <div className="w-16 h-16 rounded-2xl border-2 border-brand-blue flex items-center justify-center mb-8 text-brand-blue">
      <span className="material-symbols-outlined text-4xl flex items-center justify-center leading-none">
        science
      </span>
    </div>

    <h3 className="text-2xl font-bold mb-4">
      Ciência Aplicada
    </h3>

    <p className="text-slate-600 leading-relaxed">
      Fundamentado em estudos reais sobre termogênese e regulação hormonal
      do apetite, sem achismos ou promessas irreais.
    </p>
  </div>

          {/* Card 2 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-2xl border-2 border-brand-blue flex items-center justify-center mb-8 text-brand-blue">
              <span className="material-symbols-outlined text-4xl">
                balance
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Déficit Sustentável
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Aprenda a comer o que você gosta nas quantidades certas, mantendo
              resultados sem abrir mão da vida social.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 rounded-2xl border-2 border-brand-blue flex items-center justify-center mb-8 text-brand-blue">
              <span className="material-symbols-outlined text-4xl">
                smart_toy
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Bônus com IA
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Um planejador inteligente que monta refeições com base no que você
              já tem em casa, sem complicação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}