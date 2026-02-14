"use client";

import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Target, Award, ArrowRight, ImageIcon } from "lucide-react";
import { api } from "@/lib/api";

/* =========================
   TYPES
========================= */
interface Section {
  _id: string;
  type: string;
  content: string;
  heading?: string;
  subheading?: string;
  highlightedWord?: string;
  title?: string;
  order: number;
}

interface YoutubeVideo {
  id: string;
  title: string;
  url: string;
}


interface DescriptionBox {
  _id: string;
  type: "normal" | "mission" | "vision";
  title: string;
  content: string;
}

interface Image {
  _id: string;
  url: string;
  caption: string;
  alt?: string;
}

interface AboutData {
  ctaText: string;
  ctaPath: string;
  sections: Section[];
  descriptionBoxes: DescriptionBox[];
  media: {
    images: Image[];
    videos: any[];
  };
  bottomMediaType?: 'image' | 'video';
  heading?: string;
  subheading?: string;
  highlightedWord?: string;
}

/* =========================
   COMPONENT
========================= */
const About = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [latestYoutubeVideos, setLatestYoutubeVideos] = useState<YoutubeVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* =========================
     FETCH DATA
  ========================= */
  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setIsLoading(true);
        const [aboutRes, youtubeRes] = await Promise.all([
          api.get("/api/about"),
          api.get("/api/youtube/latest")
        ]);

        if (aboutRes.data?.success) {
          setAboutData(aboutRes.data.data);
        }

        if (youtubeRes.data?.success) {
          setLatestYoutubeVideos(youtubeRes.data.data);
        }
      } catch (err: any) {
        console.error("Error fetching about/youtube data:", err);
        setError(err.response?.data?.message || "Failed to load about page data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAboutData();
  }, []);


  /* =========================
     AOS
  ========================= */
  useEffect(() => {
    const loadAOS = async () => {
      if (typeof window !== "undefined") {
        const AOS = (
          await import("https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js")
        ).default;

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
          "https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css";
        document.head.appendChild(link);

        setTimeout(() => {
          AOS.init({
            duration: 1200,
            once: true,
            offset: 100,
            easing: "ease-out-cubic",
          });
        }, 100);
      }
    };

    loadAOS();
  }, [aboutData]);

  /* =========================
     SVG ANIMATION
  ========================= */
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
        opacity: { duration: 0.3, delay: 0.5 },
      },
    },
  };

  /* =========================
     HELPERS
  ========================= */
  // Sort sections by date or order to get the latest/correct one
  const latestSection = aboutData?.sections && aboutData.sections.length > 0
    ? [...aboutData.sections].sort((a, b) => b.order - a.order)[0]
    : null;

  const headingText = latestSection?.heading || aboutData?.heading || "About Us";
  const subheadingText = latestSection?.subheading || aboutData?.subheading || "";
  const highlightContent = latestSection?.highlightedWord || aboutData?.highlightedWord || "";

  const bottomMediaType = aboutData?.bottomMediaType || 'image';

  const getDescriptions = () =>
    aboutData?.descriptionBoxes?.filter((b) => b.type === "normal") || [];

  const getMissionBox = () =>
    aboutData?.descriptionBoxes?.find((b) => b.type === "mission");

  const getVisionBox = () =>
    aboutData?.descriptionBoxes?.find((b) => b.type === "vision");

  const dynamicVideos = aboutData?.media?.videos || [];

  const ctaText = aboutData?.ctaText || "Read More";
  const ctaPath = aboutData?.ctaPath || "#";

  const descriptions = getDescriptions();
  const missionBox = getMissionBox();
  const visionBox = getVisionBox();

  /* =========================
     LOADING / ERROR
  ========================= */
  if (isLoading) {
    return (
      <section className="py-20 bg-white">
        <div className="flex justify-center min-h-[300px] items-center">
          <div className="w-12 h-12 border-4 border-[#134698] border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-white text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-[#134698] text-white rounded-md"
        >
          Retry
        </button>
      </section>
    );
  }

  /* =========================
     JSX
  ========================= */
  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-20 bg-white overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* ================= MEDIA GRID ================= */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* SLOTS 1 & 2: LATEST YOUTUBE VIDEOS (DYNAMIC) */}
              <div
                className="relative overflow-hidden rounded-xl group aspect-square"
                data-aos="fade-right"
                data-aos-delay="100"
              >
                <iframe
                  className="w-full h-full rounded-xl"
                  src={latestYoutubeVideos[0]?.url || "https://www.youtube.com/embed/fscV52pXpCc?rel=0&modestbranding=1"}
                  title={latestYoutubeVideos[0]?.title || "Design House Video 1"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div
                className="relative overflow-hidden rounded-xl group aspect-square"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <iframe
                  className="w-full h-full rounded-xl"
                  src={latestYoutubeVideos[1]?.url || "https://www.youtube.com/embed/fscV52pXpCc?rel=0&modestbranding=1"}
                  title={latestYoutubeVideos[1]?.title || "Design House Video 2"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>


              {/* SLOTS 3 & 4: DYNAMIC IMAGES OR VIDEOS FROM ADMIN */}
              {bottomMediaType === 'video' ? (
                // Render Videos
                [0, 1].map((idx) => {
                  const video = dynamicVideos[idx];
                  return (
                    <div
                      key={video?._id || `dynamic-video-${idx}`}
                      className="relative overflow-hidden rounded-xl group aspect-square bg-gray-50 flex items-center justify-center border-2 border-dashed border-gray-200"
                      data-aos="fade-right"
                      data-aos-delay={300 + idx * 100}
                    >
                      {video ? (
                        <iframe
                          className="w-full h-full rounded-xl"
                          src={video.url}
                          title={video.title || "About Video"}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <div className="text-gray-400 text-xs text-center p-4">
                          <Target className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          Add Video via Admin
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                // Render Images
                [0, 1].map((idx) => {
                  const image = aboutData?.media?.images[idx];
                  return (
                    <div
                      key={image?._id || `dynamic-image-${idx}`}
                      className="relative overflow-hidden rounded-xl group aspect-square bg-gray-50 flex items-center justify-center border-2 border-dashed border-gray-200"
                      data-aos="fade-right"
                      data-aos-delay={300 + idx * 100}
                    >
                      {image ? (
                        <img
                          src={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${image.url}`}
                          alt={image.caption || "About Image"}
                          className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="text-gray-400 text-xs text-center p-4">
                          <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          Add Image via Admin
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* ABOUT US LABEL */}
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#134698]" />
              <span className="uppercase tracking-[0.3em] text-[#134698] font-bold text-sm">
                {headingText}
              </span>
              <div className="h-px w-8 bg-[#134698]" />
            </div>

            {/* HEADING + HIGHLIGHT */}
            <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 text-gray-900 leading-tight">
              {subheadingText}
              {highlightContent && (
                <span className="ml-2 text-[#DE802B] relative inline-block">
                  {highlightContent}
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-[#134698]/50"
                    viewBox="0 0 200 12"
                    fill="none"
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
              )}
            </motion.h2>

            {/* DESCRIPTIONS */}
            <div className="space-y-4 mb-6">
              {descriptions.map((desc) => (
                <div
                  key={desc._id}
                  className="text-gray-700 text-sm md:text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: desc.content }}
                />
              ))}
            </div>

            {/* MISSION & VISION - UPDATED STYLING */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {missionBox && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-white border-2 border-gray-200 p-6 hover:shadow-2xl hover:border-[#DE802B] transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={100}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#DE802B]/10 flex items-center justify-center flex-shrink-0 rounded">
                      <Target className="w-6 h-6 text-[#DE802B]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#134698] uppercase tracking-wide">
                        Our {missionBox.title}
                      </h3>

                    </div>
                  </div>
                  <div
                    className="text-sm text-gray-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: missionBox.content }}
                  />
                </motion.div>
              )}

              {visionBox && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="bg-white border-2 border-gray-200 p-6 hover:shadow-2xl hover:border-[#134698] transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={200}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#134698]/10 flex items-center justify-center flex-shrink-0 rounded">
                      <Award className="w-6 h-6 text-[#134698]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#DE802B] uppercase tracking-wide">
                        Our {visionBox.title}
                      </h3>

                    </div>
                  </div>
                  <div
                    className="text-sm text-gray-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: visionBox.content }}
                  />
                </motion.div>
              )}
            </div>

            {/* BUTTON */}
            <div className="flex justify-end">
              <a
                href={ctaPath}
                className="border border-[#134698] px-5 py-2.5 text-xs font-medium tracking-wider hover:bg-[#134698] hover:text-white transition flex items-center gap-2 text-[#DE802B] no-underline"
              >
                {ctaText}
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;