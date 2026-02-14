import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle, X } from "lucide-react";



// Import components from Index.tsx
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import RecentWorkSection from "@/components/sections/RecentWorkSection";
import Location from "@/components/sections/Location";
import AOS from "aos";
import "aos/dist/aos.css";

const ModularWorkstationPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 100,
    });
  }, []);

  // SVG Path Animation Variants
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 1.5,
          ease: "easeInOut",
          delay: 0.5,
        },
        opacity: {
          duration: 0.3,
          delay: 0.5,
        },
      },
    },
  };

  const features = [
    "Flexible configurations for any office layout",
    "Integrated cable management systems",
    "Adjustable privacy panels and partitions",
    "Smart storage integration solutions",
    "Ergonomic design for employee comfort",
    "Modular components for easy expansion",
    "Durable materials and premium finishes",
    "Easy reconfiguration as teams evolve",
    "Professional installation and support"
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Modern Office Workstations",
      url: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
      category: "Open Office"
    },
    {
      id: 2,
      title: "Executive Workstation Setup",
      url: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80",
      category: "Executive"
    },
    {
      id: 3,
      title: "Cubicle Workstation System",
      url: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=800&q=80",
      category: "Cubicle"
    },
    {
      id: 4,
      title: "Collaborative Workstation Layout",
      url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      category: "Collaborative"
    },
    {
      id: 5,
      title: "Minimalist Workstation Design",
      url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      category: "Minimalist"
    },
    {
      id: 6,
      title: "Tech Company Workstations",
      url: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=800&q=80",
      category: "Tech Office"
    },
    {
      id: 7,
      title: "Call Center Workstation Setup",
      url: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&q=80",
      category: "Call Center"
    },
    {
      id: 8,
      title: "Creative Agency Workstations",
      url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
      category: "Creative Agency"
    },
    {
      id: 9,
      title: "Executive Corner Workstation",
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      category: "Corner Office"
    }
  ];

  const cities = [
    "Delhi", "Ghaziabad", "Gurugram", "Mumbai", "Hyderabad", "Ahmedabad",
    "Bengaluru", "Chennai", "Faridabad", "Noida", "Greater Noida", "Jaipur",
    "Lucknow", "Ludhiana", "Bhopal", "Indore", "Pune", "Kanpur"
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Topbar & Navbar from Index */}
      <Topbar />
      <Navbar />

      {/* HERO SECTION */}
      <DynamicHero
        pageName="Modular Workstation"
        fallbackImage="https://images.unsplash.com/photo-1497215842964-222b430dc094?w=1920&q=80&auto=format&fit=crop"
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        {/* About Section with 4 Images Grid */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-16">

          {/* Content Side */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-1 lg:order-1"
          >
            {/* Styled H2 with Animated Underline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-3xl md:text-4xl lg:text-4xl font-serif mb-5 leading-tight text-gray-900"
              data-aos="fade-up"
              data-aos-delay="50"
            >
              Modular Workstation{" "}
              <span className="text-[#1E88E5] relative inline-block">
                Solutions In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#00ACC1]/50"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.path
                    d="M2 10C60 2, 140 2, 198 10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    variants={pathVariants}
                  />
                </motion.svg>
              </span>
            </motion.h2>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Design House India is the premier <strong className="text-gray-900">modular workstation design and installation specialist in India</strong>. Our flexible and efficient workstations are engineered to create productive, adaptable office environments that can evolve with your business needs while maximizing space utilization and employee comfort.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              In today's dynamic business environment, office spaces need to be flexible, functional, and future-proof. Our modular workstations provide the perfect solution for companies that need to adapt quickly to changing team sizes, work patterns, and technological requirements. From open-plan collaborative spaces to private focused work areas, we design workstations that support every type of work activity.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Our design philosophy centers on flexibility, functionality, and ergonomics. We create workstations with integrated cable management to eliminate clutter, adjustable privacy panels for focused work, and smart storage solutions that keep everything organized. The modular nature of our systems means you can easily reconfigure, expand, or adapt your workspace as your team grows and evolves.
            </p>

            <div className="space-y-3 mb-6" data-aos="fade-up" data-aos-delay="250">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <CheckCircle className="w-4 h-4 text-[#00ACC1] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Images Side with 4 Images Grid */}
          <div className="relative order-2 lg:order-2">
            <div className="relative z-10">
              {/* 4 Images Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Image 1 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80"
                    alt="Executive workstation setup"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-0 left-0 w-2/3 h-2/3 bg-gradient-to-br from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 2 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=800&q=80"
                    alt="Cubicle workstation system"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-gradient-to-bl from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 3 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="300"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
                    alt="Collaborative workstation layout"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-gradient-to-tr from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 4 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="400"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                    alt="Minimalist workstation design"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tl from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-gradient-to-tl from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute -bottom-3 -right-3 w-40 h-40 bg-[#1E88E5]/5 -z-0 rounded-lg"
            />
          </div>
        </div>

        {/* Recent Work Section Component */}
        <RecentWorkSection
          galleryItems={galleryItems}
          onImageClick={setSelectedImage}
        />

        <Location />
      </div>
      <Footer />

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>

            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <h3 className="text-white text-2xl font-bold mb-1">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-300 text-sm">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModularWorkstationPage;