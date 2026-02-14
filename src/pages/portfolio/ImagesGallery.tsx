import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import { api } from "@/lib/api";

interface ImageItem {
  id: number;
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

interface ImageGalleryProps {
  title?: string;
  subtitle?: string;
  images?: ImageItem[];
  heroImage?: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
  title: propTitle,
  subtitle: propSubtitle,
  images: propImages,
  heroImage: propHeroImage
}) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [images, setImages] = useState<ImageItem[]>(propImages || []);
  const [title, setTitle] = useState(propTitle || "Image Gallery");
  const [subtitle, setSubtitle] = useState(propSubtitle || "Crafting beautiful interior experiences");
  const [heroImage, setHeroImage] = useState(propHeroImage);
  const [loading, setLoading] = useState(!!slug);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100,
      delay: 100,
    });
  }, []);

  useEffect(() => {
    const fetchGalleryData = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        const response = await api.get(`/api/portfolio-gallery/${slug}`);

        if (response.data.success) {
          const galleryData = response.data.data;

          setTitle(galleryData.title);
          setSubtitle(galleryData.description || galleryData.highlightText || "Gallery");
          setHeroImage(`${import.meta.env.VITE_API_URL}${galleryData.mainImage}`);

          const mappedImages = galleryData.galleryImages.map((img: any, index: number) => ({
            id: index + 1,
            src: `${import.meta.env.VITE_API_URL}${img.image}`,
            alt: img.altText || galleryData.title,
            title: `${galleryData.title} - ${index + 1}`,
            description: img.altText || "Portfolio Image"
          }));

          setImages(mappedImages);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, [slug]);

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
        opacity: { duration: 0.3, delay: 0.5 }
      }
    }
  };

  const primaryColor = "#134698";
  const secondaryColor = "#DE802B";

  // Fallback images if no images are loaded and no slug is present
  const defaultImages: ImageItem[] = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
      alt: "Interior Design",
      title: "Modern Interior",
      description: "Elegant interior with modern aesthetics and sophisticated design elements"
    },
    // ... we can keep the rest or just use empty state
  ];

  const displayImages = images.length > 0 ? images : (slug ? [] : defaultImages);
  const displayHeroImage = heroImage || (displayImages.length > 0 ? displayImages[0].src : "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-16 h-16 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Topbar />
      <Navbar />

      {/* Hero Section */}
      <section ref={ref} className="relative h-[50vh] min-h-[400px] overflow-hidden bg-[#0a0a0a]">
        <motion.div
          style={{ y, scale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-10" />

          <img
            src={displayHeroImage}
            alt={title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* ... (Hero animations unchanged) ... */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full blur-[100px]"
            style={{ backgroundColor: secondaryColor }}
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.08, 0.12, 0.08],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full blur-[100px]"
            style={{ backgroundColor: primaryColor }}
          />
        </div>

        <motion.div
          style={{ opacity, y: textY }}
          className="relative z-20 h-full flex items-center justify-center"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-5"
            >
              <div className="space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif text-white leading-tight tracking-wide">
                    {title}
                    <span className="relative inline-block" style={{ color: secondaryColor }}>
                      {" "}Gallery
                      <motion.svg
                        className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-2 md:h-3"
                        viewBox="0 0 200 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        initial="hidden"
                        animate="visible"
                        style={{ color: primaryColor }}
                      >
                        <motion.path
                          d="M2 10C60 2, 140 2, 198 10"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          variants={pathVariants}
                        />
                      </motion.svg>
                    </span>
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-sm md:text-base text-gray-300 font-light max-w-2xl mx-auto tracking-wide"
                >
                  {subtitle}
                </motion.p>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="h-px w-20 mx-auto mt-5"
                style={{
                  background: `linear-gradient(to right, transparent, ${secondaryColor}, transparent)`
                }}
              />
            </motion.div>
          </div>
        </motion.div>
        {/* ... (Rest of Hero animations unchanged) ... */}
      </section>

      {/* GALLERY SECTION */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl"
            style={{ backgroundColor: primaryColor }} />
          <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl"
            style={{ backgroundColor: secondaryColor }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          {/* Section Header */}
          <div className="mb-12 md:mb-16 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div
                className="h-px w-12"
                style={{ backgroundColor: primaryColor }}
              />
              <span
                className="text-xs md:text-sm uppercase tracking-[0.25em] font-semibold"
                style={{ color: primaryColor }}
              >
                OUR IMAGE COLLECTION
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 tracking-tight"
            >
              Explore Our{" "}
              <span className="relative inline-block" style={{ color: secondaryColor }}>
                Visual Portfolio
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  style={{ color: `${primaryColor}80` }}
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
          </div>

          {/* Gallery Grid */}
          {displayImages.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-lg">
              <p className="text-xl text-gray-500 font-serif">No images available for this gallery yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {displayImages.map((image, index) => {
                const isHovered = hoveredCard === index;

                return (
                  <motion.div
                    key={image.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 80}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="group relative cursor-pointer overflow-hidden bg-white rounded-sm"
                    style={{
                      boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
                    }}
                  >
                    {/* Image Container */}
                    <div className="relative h-[320px] overflow-hidden">
                      <motion.img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                        }}
                        transition={{
                          duration: 0.7,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                      />

                      {/* Overlays and Effects (Same as before) */}
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.3) 70%, transparent 100%)'
                        }}
                        animate={{
                          opacity: isHovered ? 1 : 0.7
                        }}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Top Accent Line on Hover */}
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-[3px]"
                        style={{
                          background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`
                        }}
                        initial={{ scaleX: 0, transformOrigin: 'left' }}
                        animate={{ scaleX: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>

                    {/* Content - Always at Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <motion.h3
                        className="text-xl md:text-2xl font-serif text-white mb-2 tracking-tight leading-tight"
                        animate={{
                          y: isHovered ? -4 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {image.title || image.alt}
                      </motion.h3>

                      <motion.div
                        className="h-[2px]"
                        style={{ backgroundColor: secondaryColor }}
                        animate={{
                          width: isHovered ? "55px" : "40px",
                          opacity: isHovered ? 1 : 0.8,
                        }}
                        transition={{ duration: 0.4 }}
                      />

                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{
                          opacity: isHovered ? 1 : 0,
                          height: isHovered ? 'auto' : 0,
                          marginTop: isHovered ? 12 : 0,
                        }}
                        transition={{
                          duration: 0.4,
                          delay: isHovered ? 0.1 : 0
                        }}
                      >
                        <p className="text-sm text-gray-100 leading-relaxed mb-4">
                          {image.description}
                        </p>

                        <button
                          className="inline-flex items-center gap-2 text-white font-medium group/btn"
                        >
                          <span className="text-xs tracking-widest uppercase font-semibold"
                            style={{ color: secondaryColor }}>
                            View Image
                          </span>
                          <motion.div
                            animate={{
                              x: isHovered ? [0, 4, 0] : 0
                            }}
                            transition={{
                              repeat: isHovered ? Infinity : 0,
                              duration: 1.5,
                              ease: "easeInOut"
                            }}
                          >
                            <ArrowLeft className="w-4 h-4 rotate-180" style={{ color: secondaryColor }} />
                          </motion.div>
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white rounded-sm hover:shadow-lg transition-all duration-300"
              style={{
                backgroundColor: secondaryColor,
                boxShadow: '0 4px 14px rgba(222, 128, 43, 0.3)'
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ImageGallery;