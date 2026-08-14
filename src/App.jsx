import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Internships from "./components/Internships";
import Process from "./components/Process";
import WhyNextStep from "./components/WhyNextStep";
import WhoWeServe from "./components/WhoWeServe";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-void min-h-screen font-body overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Internships />
        <Process />
        <WhyNextStep />
        <WhoWeServe />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
