import Hero from "@/Components/Sections/Hero";
import Bundle from "@/Components/sections/Bundle";
import Audience from "@/Components/Sections/Audience";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <Hero />
      <Bundle />
      <Audience />
  
    </main>
  );
}
