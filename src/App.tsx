import TopBar from "./components/TopBar.tsx";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import Services from "./components/Services.tsx";
import Team from "./components/Team.tsx";
import Contact from "./components/Contact.tsx";

export default function App() {
  return (
    <div className="font-sans bg-[var(--color-white)] text-[var(--color-navy)] flex flex-col min-h-full">
      <TopBar />
      <Header />
      <Hero />
      <Services />
      <Team />
      <Contact />
    </div>
  );
}
