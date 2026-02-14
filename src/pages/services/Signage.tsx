import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle, X, ArrowRight } from "lucide-react";




// Import components from Index.tsx
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import Location from "@/components/sections/Location";
import AOS from "aos";
import "aos/dist/aos.css";

const SignagePage = () => {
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

  const signageTypes = [
    {
      id: 1,
      title: "LED Signboards",
      description: "Design House India is a prominent visual signage technology company in India, specializing in both indoor and outdoor signage. LED Signage is the world's most popular and outstanding eco-friendly signage, extensively utilized in the business and retail sectors to elegantly show branding and advertising.",
      features: [
        "Energy-efficient & eco-friendly",
        "High brightness & visibility",
        "3D Glow Signboards & Digital Signage",
        "Indoor & outdoor applications",
        "Long lifespan with minimal maintenance"
      ],
      image: "https://images.unsplash.com/photo-1563906267088-b029e7101114?w=800&q=80",
      category: "Illuminated Signs"
    },
    {
      id: 2,
      title: "Backlit Signage",
      description: "Backlit signage is designed to be seen with a light source shining through or behind it. This type of signage enhances visibility and brand awareness, helping you stand out from the crowd and communicate your unique message effectively.",
      features: [
        "Enhanced visibility day and night",
        "Professional Lightbox construction",
        "High-resolution printed graphics",
        "Custom sizes and shapes",
        "Energy-efficient LED lighting"
      ],
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      category: "Illuminated Signs"
    },
    {
      id: 3,
      title: "ACP Signboards",
      description: "Design House India manufactures and distributes a broad variety of ACP Signage using only high-quality raw materials. ACP signage is visible from long distances and frequently used in stores, malls, commercial complexes, corporate offices, IT Parks, and industrial parks.",
      features: [
        "Premium aluminum composite material",
        "Weather-resistant & durable",
        "Available in various colors & finishes",
        "Easy to install & maintain",
        "Modern & aesthetic appeal"
      ],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      category: "Architectural Signs"
    },
    {
      id: 4,
      title: "3D Acrylic Signboards",
      description: "Acrylic is a tough, long-lasting material ideal for sign applications. Perfect for both indoor signs and laser cut or panel work outside, available in a broad selection of colors and thicknesses.",
      features: [
        "High visibility with 3D effect",
        "Available in various colors & thicknesses",
        "Suitable for indoor & outdoor use",
        "Professional typography & branding",
        "Custom fabrication options"
      ],
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
      category: "3D Signs"
    },
    {
      id: 5,
      title: "Totem Poles & Pylons",
      description: "Totem pole signage are strategic advertising tools designed for maximum impact. Their rectangular design allows advertisers to express themselves more freely while maintaining clear, legible messaging.",
      features: [
        "Strategic height for maximum visibility",
        "Clean & basic design for clear messaging",
        "Professional metal work & welding",
        "Durable construction for outdoor use",
        "Custom shapes & sizes available"
      ],
      image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800&q=80",
      category: "Outdoor Signs"
    }
  ];

  const technologies = [
    "CNC Routing",
    "Laser Cutting",
    "High-Resolution Printing",
    "LED Lighting Techniques",
    "Latex Optimizer Technology",
    "3D Fabrication"
  ];

  const galleryItems = [
    {
      id: 1,
      title: "LED Storefront Signage",
      url: "https://images.unsplash.com/photo-1563906267088-b029e7101114?w=800&q=80",
      category: "LED Signs"
    },
    {
      id: 2,
      title: "Modern Backlit Display",
      url: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      category: "Backlit Signs"
    },
    {
      id: 3,
      title: "ACP Building Signage",
      url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      category: "ACP Signs"
    },
    {
      id: 4,
      title: "3D Acrylic Logo",
      url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80",
      category: "3D Signs"
    },
    {
      id: 5,
      title: "Outdoor Totem Pole",
      url: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800&q=80",
      category: "Totem Poles"
    },
    {
      id: 6,
      title: "Digital LED Display",
      url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80",
      category: "LED Signs"
    },
    {
      id: 7,
      title: "Channel Letter Signage",
      url: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800&q=80",
      category: "Illuminated Signs"
    },
    {
      id: 8,
      title: "Metal Fabrication Signs",
      url: "https://images.unsplash.com/photo-1576086961373-91d71dc9b6ca?w=800&q=80",
      category: "Metal Signs"
    },
    {
      id: 9,
      title: "Neon Sign Artwork",
      url: "https://images.unsplash.com/photo-1567446537710-0e9b8d4b8c1c?w=800&q=80",
      category: "Neon Signs"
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
        pageName="Signages"
        fallbackImage="https://images.unsplash.com/photo-1567446537710-0e9b8d4b8c1c?w=1920&q=80&auto=format&fit=crop"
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
              Leading{" "}
              <span className="text-[#DE802B] relative inline-block">
                Signage Manufacturers In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#134698]/50"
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
              We design any type of visual graphics to present information in a variety of formats and sizes depending on the location and purpose. The use of cutting-edge technologies and tools, such as CNC routing, laser cutting, high-resolution printing, and a variety of lighting techniques, results in a high-quality output.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              We achieve clear text and picture detail by controlling feathering and colour bleed with Latex Optimizer, a novel component consisting of positively-charged polymers suspended in a colourless, water-based ink medium, especially at high production levels. The client receives high-quality prints thanks to this cutting-edge technology.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Design House India is one of India&apos;s leading LED Signboard Manufacturer. Most of the major corporations choose the moniker Design House India. We&apos;ve been in the sign industry for a long time and have completed thousands of prominent projects across India.
            </p>

            {/* Technologies Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 px-3 py-2 rounded-lg text-center"
                >
                  <span className="text-gray-800 text-sm font-medium">{tech}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Images Side with 4 Images Grid */}
          <div className="relative order-2 lg:order-2">
            <div className="relative z-10">
              {/* 4 Images Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Image 1 - LED Signage */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1563906267088-b029e7101114?w=800&q=80"
                    alt="LED Signage"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-0 left-0 w-2/3 h-2/3 bg-gradient-to-br from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 2 - Backlit Signage */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80"
                    alt="Backlit Signage"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-gradient-to-bl from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 3 - ACP Signage */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="300"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                    alt="ACP Signage"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-gradient-to-tr from-white/30 to-transparent rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-white/20 to-transparent rounded-full blur-xl pointer-events-none" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 -left-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 group-hover:animate-[shine_1.5s_ease-in-out]" />
                  </div>
                </div>

                {/* Image 4 - 3D Acrylic */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="400"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80"
                    alt="3D Acrylic Signage"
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

        {/* Signage Types Section */}
        <div className="mb-16">
          <motion.div
            data-aos="fade-up"
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
              Our Signage Solutions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive signage solutions for every business need
            </p>
          </motion.div>

          {signageTypes.map((type, index) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center mb-16 lg:mb-20`}
            >
              <div className="lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-64 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 bg-[#134698] text-white px-3 py-1 rounded-full text-sm">
                    {type.category}
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h3 className="text-3xl lg:text-4xl font-serif text-gray-900 mb-4">{type.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{type.description}</p>
                <ul className="space-y-3 mb-6">
                  {type.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-[#134698] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-[#DE802B] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#c96f20] transition-colors"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <motion.div
            data-aos="fade-up"
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
              Our Signage Portfolio
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcasing our expertise through diverse signage projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative overflow-hidden rounded-xl aspect-square mb-4">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
                      View Details
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.category}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          data-aos="fade-up"
          className="bg-gradient-to-r from-[#134698] to-[#0d3a7a] rounded-2xl p-8 md:p-12 text-white text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-6">
            Ready to Illuminate Your Brand?
          </h2>
          <p className="text-gray-200 mb-8 text-lg max-w-2xl mx-auto">
            Contact us today for premium signage solutions that make your brand stand out.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#DE802B] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#c96f20] transition-colors inline-flex items-center gap-3"
          >
            Get Free Consultation <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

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

      {/* Custom Animation Keyframes */}
      <style jsx>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
      `}</style>
    </div>
  );
};

export default SignagePage;