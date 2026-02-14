import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle, X, Building2, Users, TrendingUp, Target, Zap, Shield, Globe } from "lucide-react";



// Import components from Index.tsx
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import RecentWorkSection from "@/components/sections/RecentWorkSection";
import Location from "@/components/sections/Location";
import AOS from "aos";
import "aos/dist/aos.css";

const CorporateInteriorPage = () => {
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
    "Strategic workspace planning for maximum productivity",
    "Ergonomic furniture and employee wellness-focused design",
    "Brand identity integration in office spaces",
    "Sustainable and eco-friendly material selection",
    "Advanced technology integration (smart offices)",
    "Collaborative and private space balance",
    "Professional yet inspiring work environments",
    "Cost-effective solutions without compromising quality",
    "Post-occupancy support and maintenance"
  ];



  const galleryItems = [
    {
      id: 1,
      title: "Modern Open Office",
      url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
      category: "Office Space"
    },
    {
      id: 2,
      title: "Executive Boardroom",
      url: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80",
      category: "Conference Room"
    },
    {
      id: 3,
      title: "Creative Workspace",
      url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
      category: "Creative Hub"
    },
    {
      id: 4,
      title: "Corporate Lobby",
      url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      category: "Reception"
    },
    {
      id: 5,
      title: "Tech Startup Office",
      url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      category: "Startup Space"
    },
    {
      id: 6,
      title: "Consultancy Firm",
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      category: "Professional"
    },
    {
      id: 7,
      title: "Co-working Space",
      url: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=800&q=80",
      category: "Co-working"
    },
    {
      id: 8,
      title: "Corporate Library",
      url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80",
      category: "Knowledge Center"
    },
    {
      id: 9,
      title: "Wellness Room",
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      category: "Wellbeing"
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
        pageName="Commercial Interior"
        fallbackImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=80&auto=format&fit=crop"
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
              Premier Corporate{" "}
              <span className="text-[#134698] relative inline-block">
                Interior Solutions In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#0d8a72]/50"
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
              Design House India is recognized as a leading <strong className="text-gray-900">corporate interior designer in India</strong>. We specialize in creating workspaces that balance professionalism, employee wellbeing, and brand identity. Our designs focus on enhancing productivity while reflecting your company's culture.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              For corporate environments, we are regarded as the best Interior Designers in India, positioned as an innovative and strategic design agency that provides customized solutions for each business while fostering excellent employee satisfaction and client relationships.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              The key to developing efficient and inspiring corporate spaces is understanding your business objectives, workflow patterns, and company culture. Our goal is to create magnificent work environments with excellent functionality, creating clean, productive, and sophisticated interiors by tailoring design solutions to each organization's unique needs.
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
                  <CheckCircle className="w-4 h-4 text-[#0d8a72] flex-shrink-0 mt-0.5" />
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
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80"
                    alt="Corporate interior 1"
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
                    src="https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80"
                    alt="Corporate interior 2"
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
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                    alt="Corporate interior 3"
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
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80"
                    alt="Corporate interior 4"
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
              className="absolute -bottom-3 -right-3 w-40 h-40 bg-[#134698]/5 -z-0 rounded-lg"
            />
          </div>
        </div>

        {/* Philosophy Section */}
        <motion.div
          data-aos="fade-up"
          className="bg-gray-50 rounded-xl p-6 mb-16"
        >
          {/* <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            We apply our basic values of creativity, uniqueness, thoughtfulness, and excitement to each and every design. Our mission is to listen, design, and offer high-quality, elegant interior solutions that go above and beyond expectations, resulting in intelligent, stunning elegance. Our store designer services, Design House India, will be provided at a very reasonable cost. We understand that exorbitant price puts customers under a lot of stress. At our retail design firm, we strive to keep our pricing cheap while increasing the amount of business. Our staff is committed to building long-term relationships with our clients. So, if you are looking for Retail Showroom Interior Designer in India then look no further and contact the experts available at Design House India. They have a team of skilled professionals who works dedicatedly to provide the customer with the best.
          </p> */}
        </motion.div>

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

export default CorporateInteriorPage;