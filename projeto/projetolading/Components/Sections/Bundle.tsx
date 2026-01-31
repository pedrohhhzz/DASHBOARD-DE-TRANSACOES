const modules = [
  {
    title: "ADHD Awareness & Support",
    description: "Evidence-based strategies for focus and behavior.",
  },
  {
    title: "Autism Spectrum Disorder (ASD)",
    description: "Communication, emotional regulation and inclusion tools.",
  },
  {
    title: "Understanding Dyslexia",
    description: "Multi-sensory literacy techniques.",
  },
];

export default function Bundle() {
  return (
    <section id="bundle" className="w-full max-w-[1200px] px-4 py-20">
      <h2 className="text-3xl font-bold mb-10">What's Inside the Bundle</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((item, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-xl border hover:shadow-xl transition"
          >
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-slate-500 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}