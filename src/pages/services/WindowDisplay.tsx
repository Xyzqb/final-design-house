import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

// Import components from Index.tsx
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import RecentWorkSection from "@/components/sections/RecentWorkSection";
import Location from "@/components/sections/Location";

const WindowDisplayPage = () => {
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
    "Seasonal and thematic window displays",
    "3D installations that create depth and intrigue",
    "Professional lighting design for maximum impact",
    "Interactive elements to engage passersby",
    "Quick and efficient display changeovers",
    "Brand storytelling through visual merchandising",
    "Attention-grabbing installations for high foot traffic",
    "Sustainable and reusable display materials",
    "Complete window display management services"
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Luxury Fashion Window Display",
      url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80",
      category: "Fashion Retail"
    },
    {
      id: 2,
      title: "Holiday Season Window Installation",
      url: "https://images.unsplash.com/photo-1572858267593-c536b369f7d6?w=800&q=80",
      category: "Seasonal Display"
    },
    {
      id: 3,
      title: "Jewelry Store Window Showcase",
      url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
      category: "Luxury Retail"
    },
    {
      id: 4,
      title: "Interactive Retail Window",
      url: "https://images.unsplash.com/photo-1574201635302-388dd92c4d3a?w=800&q=80",
      category: "Interactive Display"
    },
    {
      id: 5,
      title: "Minimalist Fashion Window",
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      category: "Minimalist Design"
    },
    {
      id: 6,
      title: "Festive Holiday Window",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
      category: "Holiday Theme"
    },
    {
      id: 7,
      title: "Contemporary Window Display",
      url: "https://images.unsplash.com/photo-1519474227846-cb6e4c79c4e3?w=800&q=80",
      category: "Modern Retail"
    },
    {
      id: 8,
      title: "Cosmetics Window Installation",
      url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
      category: "Beauty Retail"
    },
    {
      id: 9,
      title: "Lighting Focused Window",
      url: "https://images.unsplash.com/photo-1583395876352-7f34c4b23c7c?w=800&q=80",
      category: "Lighting Design"
    }
  ];

  const cities = [
    "Delhi", "Ghaziabad", "Gurugram", "Mumbai", "Hyderabad", "Ahmedabad",
    "Bengaluru", "Chennai", "Faridabad", "Noida", "Greater Noida", "Jaipur",
    "Lucknow", "Ludhiana", "Bhopal", "Indore", "Pune", "Kanpur"
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Topbar />
      <Navbar />

      {/* HERO SECTION */}
      <DynamicHero
        pageName="Window Display"
        fallbackImage="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1920&q=80&auto=format&fit=crop"
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-16">
          {/* Content Side */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="order-1 lg:order-1"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-3xl md:text-4xl lg:text-4xl font-serif mb-5 leading-tight text-gray-900"
              data-aos="fade-up"
              data-aos-delay="50"
            >
              Creative Window Display{" "}
              <span className="text-[#9C27B0] relative inline-block">
                Solutions In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#FF9800]/50"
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
              Design House India is the premier <strong className="text-gray-900">window display design and installation service provider in India</strong>. Our captivating window displays are designed to stop passersby in their tracks, tell compelling brand stories, and drive significant foot traffic into retail stores. We transform ordinary storefronts into extraordinary visual experiences.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              A well-designed window display is often the first point of contact between your brand and potential customers. Our creative team specializes in developing window installations that not only showcase products but also create emotional connections, generate curiosity, and reflect your brand's personality. From luxury boutiques to high-street retailers, we create displays that stand out in any environment.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              We understand the importance of seasonality and trends in retail. Our window display services include regular updates and seasonal transformations that keep your storefront fresh and relevant throughout the year. Whether it's festive holiday displays, seasonal promotions, or brand campaigns, we ensure your windows always tell a compelling story that resonates with your target audience.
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
                  <CheckCircle className="w-4 h-4 text-[#FF9800] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Images Side with 4 Images Grid */}
          <div className="relative order-2 lg:order-2">
            <div className="relative z-10">
              <div className="grid grid-cols-2 gap-4">
                {/* Image 1 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="100"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1572858267593-c536b369f7d6?w=800&q=80"
                    alt="Holiday window display"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Image 2 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80"
                    alt="Jewelry window showcase"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-bl from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Image 3 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-right"
                  data-aos-delay="300"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1574201635302-388dd92c4d3a?w=800&q=80"
                    alt="Interactive retail window"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Image 4 */}
                <div
                  className="relative overflow-hidden rounded-xl group"
                  data-aos="fade-left"
                  data-aos-delay="400"
                  data-aos-duration="1000"
                >
                  <img
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80"
                    alt="Festive holiday window"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tl from-white/40 via-white/10 to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute -bottom-3 -right-3 w-40 h-40 bg-[#9C27B0]/5 -z-0 rounded-lg"
            />
          </div>
        </div>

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
                <p className="text-gray-300 text-sm">{(selectedImage as any).category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WindowDisplayPage;