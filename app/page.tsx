import Hero from "./components/Hero";
import SketchSection from "./components/SketchSection";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Solutions from "./components/Solutions";
import Products from "./components/Products";
import Process from "./components/Process";
import Projects from "./components/Projects";
import ContactCards from "./components/ContactCards";
import ContactUs from "./components/ContactUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <SketchSection />
      <About />
      <Services />
      <Products />
      <WhyChooseUs />
      <Solutions />
      <Process />
      <Projects />
      <ContactCards />
      <ContactUs />
    </main>
  );
}
