import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Specialties from "@/components/Specialties";
import USP from "@/components/USP";
import Catering from "@/components/Catering";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Story />
      <Specialties />
      <USP />
      <Catering />
      <Contact />
      <Footer />
    </main>
  );
}
