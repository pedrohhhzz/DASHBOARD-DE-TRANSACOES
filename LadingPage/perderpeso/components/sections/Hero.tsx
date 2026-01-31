import Image from "next/image";


export function Hero() {
  return (
    <section
    id="home"
    className="pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-5xl font-extrabold">
          DESCUBRA O MOTIVO QUE FAZ VOCÊ NÃO PERDER PESO DE FORMA NATURAL
          </h1>

          <p className="mt-6 text-xl text-slate-600">
            O método passo a passo baseado em déficit calórico inteligente e
            psicologia alimentar. Transforme seu corpo comendo o que gosta, sem
            dietas restritivas.
          </p>

          <a
            href="#cta"
            className="inline-block mt-8 bg-blue-500 text-white px-8 py-4 rounded-xl font-bold"
          >
            Quero Começar Meus 30 Dias Agora
          </a>
        </div>

      <div className="flex justify-end w-full md:w-auto">
          <Image
            src="/herodireita.png"
            alt="Hero visual"
            width={500}
            height={500}
            className="rounded-3xl"
            priority
          />
        </div>


      </div>

     
    </section>
  )
}