/* file: website/src/components/Hero.jsx */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { api } from "@/lib/api"; // Ensure this points to your backend API

const Hero = () => {
  const [heroSlides, setHeroSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch hero slides from API
  useEffect(() => {
    const fetchHeroSlides = async () => {
      try {
        setIsLoading(true);
        // Ensure this API endpoint matches your backend URL (e.g., http://localhost:5000/api/hero/active)
        const response = await api.get('/api/hero/active');

        if (response.data.success) {
          // Double-check scheduling on frontend just in case
          const activeSlides = response.data.data.filter(slide => {
            if (!slide.isActive) return false;

            // Check schedule if exists
            if (slide.schedule?.startDate && slide.schedule?.startTime) {
              const now = new Date().getTime();
              const startDateTime = new Date(
                slide.schedule.startDate + 'T' + slide.schedule.startTime
              ).getTime();
              const endDateTime = slide.schedule.endDate && slide.schedule.endTime
                ? new Date(slide.schedule.endDate + 'T' + slide.schedule.endTime).getTime()
                : null;

              // Check if slide should be shown based on schedule
              if (now < startDateTime) return false; // Not started yet
              if (endDateTime && now > endDateTime) return false; // Already ended
            }

            return true;
          });

          setHeroSlides(activeSlides);
        }
      } catch (error) {
        console.error('Failed to fetch hero slides:', error);
        setHeroSlides([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroSlides();

    // Refresh slides every 30 seconds to check schedule changes
    const interval = setInterval(fetchHeroSlides, 30000);
    return () => clearInterval(interval);
  }, []);

  // Auto slide change
  useEffect(() => {
    if (heroSlides.length === 0) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleSlideChange = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  // Loading state
  if (isLoading) {
    return (
      <section className="relative h-[100svh] w-full overflow-hidden bg-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
      </section>
    );
  }

  // No slides available
  if (heroSlides.length === 0) {
    return (
      <section className="relative h-[100svh] w-full overflow-hidden bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-2">No Active Slides</h2>
          <p className="text-white/60">Please add hero slides from admin panel</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-black">
      {/* Background Images with Animation */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 200, damping: 30 },
            opacity: { duration: 0.8 },
            scale: { duration: 1.2 },
          }}
          className="absolute inset-0 z-0"
        >
          {/* Gradient Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          />

          {/* Image with Ken Burns Effect */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 7, ease: "easeOut" }}
          >
            <img
              src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${heroSlides[current]?.image}`}
              // Added Alt Text Support here:
              alt={heroSlides[current]?.altText || heroSlides[current]?.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/1920x1080?text=Hero+Image';
              }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Decorative Blur Elements */}
      <div className="absolute top-40 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl z-10" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl z-10" />

      {/* Content Container */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 h-full flex flex-col justify-center items-start text-left text-white pt-20 pb-36 sm:pb-28 md:pt-24 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            {/* Subtitle with Icon */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6"
            >
              <span className="w-8 sm:w-12 h-[1px] bg-white/40" />
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-semibold text-white/90 flex items-center gap-1.5 sm:gap-2">
                <Sparkles size={12} className="text-white/70" />
                {heroSlides[current]?.subtitle}
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4 leading-[1.1] tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {heroSlides[current]?.title}
            </motion.h1>

            {/* Highlighted Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 md:mb-8 leading-[1.1] tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif", color: '#DE802B' }}
            >
              {heroSlides[current]?.highlight}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9 }}
              className="text-xs sm:text-sm md:text-base lg:text-lg font-light mb-5 sm:mb-6 max-w-md sm:max-w-xl md:max-w-2xl text-white/85 leading-relaxed tracking-wide"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {heroSlides[current]?.description}
            </motion.p>

            {/* CTA Buttons - Using dynamic values from API */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <a
                href={heroSlides[current]?.button1Url || "/projects-list"} // Button 1 URL
                className="group relative overflow-hidden rounded-full px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 md:py-3.5 text-white hover:opacity-90 transition-all duration-500 uppercase tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] text-[9px] sm:text-[10px] font-bold border-2 border-white inline-flex items-center justify-center"
                style={{ backgroundColor: '#1945a1' }}
              >
                <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 justify-center">
                  {heroSlides[current]?.button1Name || "View Our Projects"} {/* Button 1 Name */}
                  <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </a>

              <a
                href={heroSlides[current]?.button2Url || "/contact-list"} // Button 2 URL
                className="group relative overflow-hidden rounded-full px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 md:py-3.5 border-2 hover:opacity-90 transition-all duration-500 uppercase tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] text-[9px] sm:text-[10px] font-bold bg-white inline-flex items-center justify-center"
                style={{ color: '#1945a1', borderColor: '#1945a1' }}
              >
                <span className="relative z-10 flex items-center gap-1.5 sm:gap-2 justify-center">
                  {heroSlides[current]?.button2Name || "Get Free Consultation"} {/* Button 2 Name */}
                  <Sparkles size={10} className="sm:w-3 sm:h-3 group-hover:rotate-180 transition-transform duration-500" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Indicators - Right Side */}
      <div className="absolute bottom-28 sm:bottom-24 md:bottom-20 right-3 sm:right-4 md:right-12 z-30 flex flex-col gap-3 sm:gap-4 md:gap-5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => handleSlideChange(i)}
            className="group relative flex items-center justify-end"
          >
            <motion.span
              className="hidden md:block absolute right-0 text-[10px] font-semibold text-white/0 group-hover:text-white/70 transition-all duration-300 mr-16 uppercase tracking-wider"
              whileHover={{ x: -10 }}
            >
              0{i + 1}
            </motion.span>
            <div className="relative w-10 sm:w-12 md:w-16 h-[2px] bg-white/20 overflow-hidden">
              <motion.span
                className="absolute left-0 top-0 h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: i === current ? "100%" : "0%" }}
                transition={{ duration: i === current ? 5 : 0.5, ease: "linear" }}
              />
            </div>
            <span
              className={`ml-2 sm:ml-3 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${i === current ? "bg-white scale-100" : "bg-white/30 scale-75 group-hover:bg-white/50"
                }`}
            />
          </button>
        ))}
      </div>

      {/* Navigation Arrows - Bottom Left */}
      <div className="absolute bottom-28 sm:bottom-24 md:bottom-16 left-3 sm:left-4 md:left-12 z-30 flex items-center gap-2 sm:gap-3 md:gap-4">
        <button
          onClick={prevSlide}
          className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border-2 border-white/20 flex items-center justify-center text-white/60 hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border-2 border-white/20 flex items-center justify-center text-white/60 hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
        </button>
      </div>

      {/* Bottom Decorative Line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent z-30"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
    </section>
  );
};

export default Hero;