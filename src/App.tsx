import Navbar from "./components/layout/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";
import { Button } from "./components/ui/Button";
import { ArrowBigUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function App() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      if (window.scrollY > heroHeight - 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleUpper = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Navbar />
        <ScrollProgress />
        <Hero />
        <About />
        <Portfolio />
        <Skills />
        <Contact />
        <Footer />
      </div>
      {visible && (
        <Button
          className="fixed bottom-8 left-8 rounded-md cursor-pointer"
          onClick={handleUpper}
        >
          {<ArrowBigUp size={24} />}
        </Button>
      )}
    </>
  );
}
