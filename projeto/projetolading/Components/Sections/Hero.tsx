import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col gap-6">
        <span className="inline-flex bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
         Pacote popular
        </span>

        <h1 className="text-6xl font-black leading-tight">
          Combo de Materiais para Educação Inclusiva
        </h1>

        <p className="text-slate-500 text-lg">
          Voce é professor(a) buscando recursos eficazes para apoiar alunos com necessidades especiais? 
          Nosso combo exclusivo oferece planos de aula detalhados, atividades práticas e estratégias comprovadas para criar um ambiente de aprendizagem inclusivo e envolvente. 
          Capacite-se com ferramentas que fazem a diferença na vida dos seus alunos!
        </p>

        <div className="flex gap-4">
          
          <button className="border-2 border-primary text-primary px-6 py-4 rounded-lg font-bold">
            A SOLUÇÃO QUE VOCÊ PRECISA ESTÁ AQUI!
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <Image
        src="/img/imagem-crianças.png"
        alt="Inclusive classroom"
        width={900}
        height={900}
        className="object-contain drop-shadow-2xl"
      />
      </div>
    </section>
  );
}