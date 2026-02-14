import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";

interface PageItem {
  title: string;
  description: string;
  image: string;
  href?: string;
}

interface PageTemplateProps {
  heroImage: string;
  mainTitle: string;
  highlightedTitle?: string;
  subtitle: string;
  sectionTitle: string;
  sectionSubtitle: string;
  portfolioTitle?: string;
  items: PageItem[];
  primaryColor?: string;
  secondaryColor?: string;
  showReadMore?: boolean;
  onReadMoreClick?: (item: PageItem, index: number) => void;
}

const PageTemplate: React.FC<PageTemplateProps> = ({
  heroImage,
  mainTitle,
  highlightedTitle,
  subtitle,
  sectionTitle,
  sectionSubtitle,
  portfolioTitle = "OUR PORTFOLIO",
  items,
  primaryColor = "#134698",
  secondaryColor = "#DE802B",
  showReadMore = true,
  onReadMoreClick
}) => {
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

  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 1.5,
          ease: "easeInOut",
          delay: 0.5
        },
        opacity: {
          duration: 0.3,
          delay: 0.5
        }
      }
    }
  };

  const handleReadMoreClick = (item: PageItem, index: number) => {
    if (onReadMoreClick) {
      onReadMoreClick(item, index);
    }
    console.log(`Read More clicked for: ${item.title}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Topbar />
      <Navbar />

      {/* Hero Section - UNCHANGED */}
      <section ref={ref} className="relative h-[50vh] min-h-[400px] overflow-hidden bg-[#0a0a0a]">
        <motion.div 
          style={{ y, scale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-10" />
          
          <img
            src={heroImage}
            alt={mainTitle}
            className="w-full h-full object-cover"
          />
        </motion.div>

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
                    {mainTitle}
                    {highlightedTitle && (
                      <>
                        , {" "}
                        <span className="relative inline-block" style={{ color: secondaryColor }}>
                          {highlightedTitle}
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
                      </>
                    )}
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

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.9 }}
          className="absolute top-1/4 left-12 z-20 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full shadow-lg"
            style={{ 
              backgroundColor: secondaryColor,
              boxShadow: `0 0 20px ${secondaryColor}80`
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.1 }}
          className="absolute top-1/3 right-20 z-20 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 15, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 border rounded-full shadow-lg"
            style={{ 
              borderColor: primaryColor,
              boxShadow: `0 0 20px ${primaryColor}80`
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border border-gray-500/40 rounded-full flex items-start justify-center p-1.5 backdrop-blur-sm bg-black/20"
          >
            <motion.div 
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-gray-400 rounded-full" 
            />
          </motion.div>
        </motion.div>
      </section>

      {/* IMPROVED GALLERY SECTION - Professional Interior Design Style */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl" 
               style={{ backgroundColor: primaryColor }} />
          <div className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl" 
               style={{ backgroundColor: secondaryColor }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          {/* Section Header - LEFT ALIGNED */}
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
                {portfolioTitle}
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 tracking-tight"
            >
              {sectionTitle}{" "}
              <span className="relative inline-block" style={{ color: secondaryColor }}>
                {sectionSubtitle}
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

          {/* Gallery Grid - Enhanced UI/UX */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9">
            {items.map((item, index) => {
              const isHovered = hoveredCard === index;
              
              return (
                <motion.div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative cursor-pointer overflow-hidden bg-white"
                  onClick={() => item.href && (window.location.href = item.href)}
                  style={{
                    boxShadow: isHovered 
                      ? '0 12px 40px rgba(0,0,0,0.15)' 
                      : '0 4px 20px rgba(0,0,0,0.08)',
                    transition: 'box-shadow 0.4s ease'
                  }}
                >
                  {/* Image Container */}
                  <div className="relative h-[320px] overflow-hidden">
                    {/* Main Image */}
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      animate={{
                        scale: isHovered ? 1.12 : 1,
                      }}
                      transition={{ 
                        duration: 0.8,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      }}
                    />
                    
                    {/* Gradient Overlay - Professional Dark Tint */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60" />
                    
                    {/* Hover Overlay - Blackish with Image Visible */}
                    <motion.div 
                      className="absolute inset-0 bg-black/50"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ duration: 0.5 }}
                    />

                    {/* Animated Top Border */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-[3px]"
                      style={{ 
                        background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor}, ${primaryColor})`
                      }}
                      initial={{ scaleX: 0, transformOrigin: 'center' }}
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />

                    {/* Bottom Border Accent */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ backgroundColor: secondaryColor }}
                      initial={{ scaleX: 0, transformOrigin: 'left' }}
                      animate={{ scaleX: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    />

                    {/* Corner Frame Elements */}
                    <motion.div
                      className="absolute top-4 right-4"
                      initial={{ opacity: 0, rotate: 0 }}
                      animate={{ 
                        opacity: isHovered ? 0.6 : 0,
                        rotate: isHovered ? 90 : 0
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-14 h-14 border-t-2 border-r-2 rounded-tr-sm" 
                           style={{ borderColor: secondaryColor }} />
                    </motion.div>

                    {/* Number Badge - Subtle Index */}
                    <motion.div
                      className="absolute top-5 left-5 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center font-serif font-bold"
                      style={{ 
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        color: secondaryColor,
                        border: `2px solid ${secondaryColor}40`
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: isHovered ? 1 : 0,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </motion.div>
                  </div>

                  {/* Content Section - Bottom Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                    {/* Category Label - Appears on Hover */}
                    <motion.div
                      className="mb-2"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ 
                        opacity: isHovered ? 1 : 0,
                        y: isHovered ? 0 : -10
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <span 
                        className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full backdrop-blur-sm"
                        style={{ 
                          backgroundColor: `${secondaryColor}20`,
                          color: secondaryColor,
                          border: `1px solid ${secondaryColor}40`
                        }}
                      >
                        Interior Design
                      </span>
                    </motion.div>

                    {/* Title */}
                    <motion.h3
                      className="text-xl md:text-2xl font-serif text-white mb-2 tracking-tight leading-tight"
                      style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
                      animate={{
                        y: isHovered ? -6 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      {item.title}
                    </motion.h3>

                    {/* Decorative Line with Icon */}
                    <div className="flex items-center gap-2 mb-3">
                      <motion.div
                        className="h-[2px] rounded-full"
                        style={{ backgroundColor: secondaryColor }}
                        animate={{
                          width: isHovered ? "60px" : "45px",
                        }}
                        transition={{ duration: 0.4 }}
                      />
                      <motion.div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: secondaryColor }}
                        animate={{
                          scale: isHovered ? 1.3 : 1,
                          opacity: isHovered ? 1 : 0.7
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    
                    {/* Description - Enhanced Typography */}
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ 
                        opacity: isHovered ? 1 : 0,
                        height: isHovered ? 'auto' : 0,
                        marginTop: isHovered ? 8 : 0,
                      }}
                      transition={{ 
                        duration: 0.4,
                        delay: isHovered ? 0.1 : 0
                      }}
                    >
                      <p className="text-sm text-gray-100 leading-relaxed mb-5" 
                         style={{ textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
                        {item.description}
                      </p>

                      {/* Call to Action Button - Enhanced */}
                      {showReadMore && (
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReadMoreClick(item, index);
                          }}
                          className="relative inline-flex items-center gap-3 px-5 py-2.5 rounded-full font-medium overflow-hidden group/btn"
                          style={{
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(8px)',
                            border: `1.5px solid ${secondaryColor}60`
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            backgroundColor: secondaryColor
                          }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {/* Button Background Gradient */}
                          <motion.div
                            className="absolute inset-0 opacity-0 group-hover/btn:opacity-100"
                            style={{
                              background: `linear-gradient(135deg, ${secondaryColor}, ${primaryColor})`
                            }}
                            transition={{ duration: 0.3 }}
                          />
                          
                          <span className="relative text-xs tracking-widest uppercase font-bold text-white z-10">
                            View Details
                          </span>
                          
                          <motion.div
                            className="relative z-10"
                            animate={{
                              x: isHovered ? [0, 5, 0] : 0
                            }}
                            transition={{
                              repeat: isHovered ? Infinity : 0,
                              duration: 1.5,
                              ease: "easeInOut"
                            }}
                          >
                            <ArrowRight className="w-4 h-4 text-white" />
                          </motion.div>
                        </motion.button>
                      )}
                    </motion.div>
                  </div>

                  {/* Shine Effect - Diagonal Sweep */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                    }}
                    initial={{ x: '-150%', y: '-150%' }}
                    animate={{
                      x: isHovered ? '150%' : '-150%',
                      y: isHovered ? '150%' : '-150%',
                    }}
                    transition={{
                      duration: 1.2,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Vignette Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.3) 100%)'
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PageTemplate;