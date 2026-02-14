import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";



import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import HowWeWork from '@/components/sections/HowWeWork';
import LogoMarquee from "@/components/sections/LogoMarquee";
import Services from "@/components/sections/Services";
import ServicesSection from "@/components/sections/ServicesSection";
import ServicesCarousel from "@/components/sections/ServicesCarousel";
import StatsCounter from "@/components/sections/StatsCounter";

import Projects from "@/components/sections/Projects";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import RecentArticles from "@/components/sections/RecentArticles";
import Location from "@/components/sections/Location";
import Footer from "@/components/sections/Footer";

const Index = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
    });
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Topbar />
      <Navbar />

      <main>  {/* ✅ YEH CHANGE KIYA */}
        <Hero />
        <About />
        <HowWeWork />
        {/* <Services /> */}

        <ServicesCarousel />


        {/* <ServicesSection /> */}
        <StatsCounter />
        <LogoMarquee />


        {/* <Projects /> */}
        {/* <Gallery /> */}
        <Testimonials />
        <RecentArticles />
      </main>

      <Location />
      <Footer />
    </div>
  );
};

export default Index;