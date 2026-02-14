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

const AcrylicDisplayPage = () => {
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
    "Crystal clear acrylic for maximum product visibility",
    "Custom designed shapes and sizes to fit any product",
    "Integrated LED lighting for enhanced visual appeal",
    "Lightweight yet durable construction",
    "Easy to clean and maintain",
    "Scratch-resistant and UV-protected surfaces",
    "Modular designs for flexible arrangements",
    "Brand customization with logos and colors",
    "Eco-friendly and recyclable materials"
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Acrylic Cosmetic Display",
      url: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
      category: "Cosmetics Display"
    },
    {
      id: 2,
      title: "Jewelry Showcase Stand",
      url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      category: "Jewelry Display"
    },
    {
      id: 3,
      title: "LED Acrylic Counter",
      url: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
      category: "Counter Display"
    },
    {
      id: 4,
      title: "Acrylic Watch Display",
      url: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
      category: "Watch Display"
    },
    {
      id: 5,
      title: "Perfume Acrylic Stand",
      url: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=800&q=80",
      category: "Perfume Display"
    },
    {
      id: 6,
      title: "Sunglasses Display",
      url: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80",
      category: "Eyewear Display"
    },
    {
      id: 7,
      title: "Electronics Acrylic Case",
      url: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&q=80",
      category: "Tech Display"
    },
    {
      id: 8,
      title: "Custom Shape Display",
      url: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
      category: "Custom Display"
    },
    {
      id: 9,
      title: "Multi-Level Display",
      url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
      category: "Tiered Display"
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
        pageName="Acrylic Display"
        fallbackImage="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&q=80&auto=format&fit=crop"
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
              Premium Acrylic Display{" "}
              <span className="text-[#00CED1] relative inline-block">
                Solutions In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#9370DB]/50"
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
              Design House India is the premier <strong className="text-gray-900">acrylic display manufacturer and designer in India</strong>. Our crystal clear acrylic displays offer unmatched product visibility while adding a touch of modern elegance to any retail environment. Perfect for showcasing jewelry, cosmetics, electronics, and premium products.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Acrylic displays are the ideal solution for retailers who want to present their products with maximum impact. The transparency and clarity of acrylic allow customers to see every detail of your products, while the material's versatility enables us to create custom shapes and designs that perfectly complement your brand identity.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Our acrylic displays combine aesthetic appeal with practical functionality. They're lightweight yet durable, easy to clean, and can be integrated with LED lighting to create stunning visual effects. Whether you need countertop displays, wall-mounted units, or freestanding showcases, we create solutions that enhance your products and elevate your brand.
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
                  <CheckCircle className="w-4 h-4 text-[#9370DB] flex-shrink-0 mt-0.5" />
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
                    src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
                    alt="Acrylic jewelry display"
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
                    src="https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=800&q=80"
                    alt="Perfume acrylic stand"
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
                    src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80"
                    alt="LED acrylic counter"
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
                    src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80"
                    alt="Sunglasses acrylic display"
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
              className="absolute -bottom-3 -right-3 w-40 h-40 bg-[#00CED1]/5 -z-0 rounded-lg"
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

export default AcrylicDisplayPage;