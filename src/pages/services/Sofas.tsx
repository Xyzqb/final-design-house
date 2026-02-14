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

const SofasPage = () => {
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
    "Premium upholstery fabrics including leather and velvet",
    "Custom dimensions to perfectly fit your space",
    "Recliner and sleeper sofa options available",
    "Durable hardwood frames for long-lasting comfort",
    "Wide variety of styles from contemporary to classic",
    "Modular sofa systems for flexible configurations",
    "High-density foam and premium cushioning",
    "Professional delivery and installation services",
    "Customizable color and fabric selections"
  ];

  const galleryItems = [
    {
      id: 1,
      title: "Modern L-Shaped Sectional Sofa",
      url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      category: "Sectional Sofa"
    },
    {
      id: 2,
      title: "Luxury Leather Sofa Set",
      url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
      category: "Leather Sofa"
    },
    {
      id: 3,
      title: "Contemporary Fabric Sofa",
      url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
      category: "Fabric Sofa"
    },
    {
      id: 4,
      title: "Classic Chesterfield Sofa",
      url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80",
      category: "Chesterfield"
    },
    {
      id: 5,
      title: "Recliner Sofa Set",
      url: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
      category: "Recliner"
    },
    {
      id: 6,
      title: "Modular Sofa System",
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      category: "Modular"
    },
    {
      id: 7,
      title: "Velvet Luxury Sofa",
      url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      category: "Velvet Sofa"
    },
    {
      id: 8,
      title: "Corner Sofa Unit",
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      category: "Corner Sofa"
    },
    {
      id: 9,
      title: "Modern Loveseat Sofa",
      url: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&q=80",
      category: "Loveseat"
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
        pageName="Sofas"
        fallbackImage="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920&q=80&auto=format&fit=crop"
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
              Custom Sofa Design{" "}
              <span className="text-[#673AB7] relative inline-block">
                Solutions In India
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#FFC107]/50"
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
              Design House India is the premier <strong className="text-gray-900">custom sofa design and manufacturing specialist in India</strong>. Our luxurious sofa sets are crafted to provide exceptional comfort while adding sophisticated style to your living spaces. From contemporary L-shaped sectionals to classic Chesterfields, we create seating solutions that perfectly balance form and function.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              The sofa is the centerpiece of any living room - where families gather, conversations flow, and relaxation happens. We design sofas that not only look beautiful but also feel incredibly comfortable for years of use. Our focus on quality materials, expert craftsmanship, and thoughtful design ensures that every sofa we create becomes a cherished part of your home.
            </p>

            <p
              className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              We understand that every home and family has unique needs. That's why we offer complete customization - from selecting premium upholstery fabrics like leather and velvet to designing custom dimensions that perfectly fit your space. Our sofas feature durable hardwood frames, high-density foam cushioning, and meticulous attention to detail that sets them apart from ordinary furniture.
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
                  <CheckCircle className="w-4 h-4 text-[#FFC107] flex-shrink-0 mt-0.5" />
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
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
                    alt="Luxury leather sofa set"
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
                    src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80"
                    alt="Contemporary fabric sofa"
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
                    src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80"
                    alt="Classic Chesterfield sofa"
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
                    src="https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80"
                    alt="Recliner sofa set"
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
              className="absolute -bottom-3 -right-3 w-40 h-40 bg-[#673AB7]/5 -z-0 rounded-lg"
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

export default SofasPage;