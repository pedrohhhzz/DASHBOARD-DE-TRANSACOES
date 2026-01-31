export default function Audience() {
  return (
    <section id="audience" className="w-full bg-slate-50 py-20">
     <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-black mb-8">
          Who is this for?
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "K-12 Teachers",
            "SEN Coordinators",
            "Teaching Assistants",
            "Supportive Parents",
          ].map((item) => (
            <div
              key={item}
              className="p-6 bg-white rounded-xl border"
            >
              <h3 className="font-bold">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}