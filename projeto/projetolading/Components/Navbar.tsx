"use client";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-3">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            🎓
          </div>
          EduInclusive
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#bundle">Produtos</a>
          <a href="#audience">Bonus</a>
          <a href="#pricing">Preço</a>
        </nav>

        <button className="bg-primary text-white px-4 py-2 rounded-lg font-bold">
          Enroll Now
        </button>
      </div>
    </header>
  );
}