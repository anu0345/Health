import { useState, useEffect } from "react";
import Loader from "./components/Loader/Loader";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Mission from "./components/Mission/Mission";
import ServicePlans from "./components/ServicePlans/ServicePlans";
import OurProcess from "./components/OurProcess/OurProcess";
//import StackedCards from "./components/StackedCards/StackedCards";
import Benefits from "./components/Benefits/Benefits";
//import Testimonials from "./components/Testimonials/Testimonials";
//import Gallery from "./components/Gallery/Gallery";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollTop from "./components/ScrollTop/ScrollTop";
import BrochureDownload from "./components/BrochureDownload/BrochureDownload";
import { ApplicationFormFloatButton } from "./components/ApplicationForm/ApplicationForm";
import { useScrollReveal } from "./hooks/useScrollReveal";
import "./App.css";

export default function App() {
  const [loaderHidden, setLoaderHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaderHidden(true), 2000);
    return () => clearTimeout(t);
  }, []);

  useScrollReveal();

  return (
    <>
      <Loader hidden={loaderHidden} />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Mission />
      <ServicePlans />
      <OurProcess />
      <Benefits />
      
      <Contact />
      <BrochureDownload />
      <ApplicationFormFloatButton />
      <Footer />
      <ScrollTop />
    </>
  );
}