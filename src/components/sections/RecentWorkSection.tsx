// src/components/sections/RecentWorkSection.tsx
import { useState } from "react";
import { motion } from "framer-motion";

interface GalleryItem {
  id: number;
  title: string;
  url: string;
  category: string;
}

interface RecentWorkSectionProps {
  galleryItems: GalleryItem[];
  onImageClick: (item: GalleryItem) => void;
}

const RecentWorkSection = ({ galleryItems, onImageClick }: RecentWorkSectionProps) => {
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

return (
  <div className="mb-0 pt-0 mt-0">

      {/* Header - Left Aligned like Recent Articles */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
       className="text-left mb-6"

      >
        {/* Styled Span with Lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-2"

        >
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#134698]"></div>
          <span className="text-sm md:text-base uppercase tracking-[0.35em] text-[#134698] font-bold">
            OUR PORTFOLIO
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#134698]"></div>
        </motion.div>

        {/* Styled H2 with Animated Underline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
         className="text-2xl md:text-3xl lg:text-4xl font-serif mb-3 leading-tight text-gray-900"

        >
          Our Recent{" "}
          <span className="text-[#DE802B] relative inline-block">
            Work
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

        <p className="text-gray-700 leading-relaxed text-sm md:text-base max-w-2xl">
          Real homes. Real elegance.
        </p>
      </motion.div>
      
      {/* Gallery Grid - 3 Columns */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-0">

        {galleryItems.map((item, idx) => (
          <motion.div
            key={item.id}
            data-aos="zoom-in"
            data-aos-delay={idx * 50}
            className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-[4/3]"
            onClick={() => onImageClick(item)}
          >
            <img 
              src={item.url}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay with Title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="text-white text-xl font-bold mb-1">
                  {item.title}
                </h4>
              </div>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 right-4">
              <span className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-medium text-gray-800">
                {item.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <button className="rounded-md border border-[#134698] px-8 py-3 text-sm tracking-wider hover:bg-[#134698] hover:text-white transition-all duration-300 font-medium text-[#DE802B] shadow-lg hover:shadow-xl">
          View All
        </button>
      </div>
    </div>
  );
};

export default RecentWorkSection;