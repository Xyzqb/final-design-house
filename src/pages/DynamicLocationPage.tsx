import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X, MapPin } from "lucide-react";
import { Helmet } from "react-helmet-async";
import AOS from "aos";
import "aos/dist/aos.css";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import Location from "@/components/sections/Location";
import { api } from "@/lib/api";

const DynamicLocationPage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [pageData, setPageData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<any>(null);

    useEffect(() => {
        const fetchPageData = async () => {
            try {
                setIsLoading(true);
                const response = await api.get(`/api/custom-pages/slug/${slug}`);
                if (response.data.success) {
                    setPageData(response.data.data);
                } else {
                    navigate("/404");
                }
            } catch (error) {
                console.error("Error fetching page data:", error);
                navigate("/404");
            } finally {
                setIsLoading(false);
            }
        };

        if (slug) {
            fetchPageData();
            window.scrollTo(0, 0);
        }
    }, [slug, navigate]);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-out-cubic",
            offset: 100,
        });
    }, []);

    const pathVariants: any = {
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

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!pageData) return null;

    const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Helmet>
                <title>{pageData.seo?.metaTitle || pageData.title}</title>
                <meta name="description" content={pageData.seo?.metaDescription} />
                <meta name="keywords" content={pageData.seo?.metaKeyword} />
                <meta property="og:title" content={pageData.seo?.ogTitle || pageData.title} />
                <meta property="og:description" content={pageData.seo?.ogDescription} />
                {pageData.seo?.ogImage && <meta property="og:image" content={`${baseUrl}${pageData.seo.ogImage}`} />}
                {pageData.seo?.schemaMarkup && (
                    <script type="application/ld+json">
                        {pageData.seo.schemaMarkup}
                    </script>
                )}
            </Helmet>

            <Topbar />
            <Navbar />

            <DynamicHero
                pageName={pageData.title}
                fallbackImage={`${baseUrl}${pageData.mainImage.url}`}
            />

            <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start mb-16">
                    {/* Content Side */}
                    <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-4xl font-serif mb-5 leading-tight text-gray-900">
                            {pageData.highlightedTitle}{" "}
                            <span className="text-[#DE802B] relative inline-block">
                                {pageData.location}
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
                        </h2>

                        <div className="flex items-center gap-2 text-[#134698] font-bold mb-6">
                            <MapPin className="w-5 h-5" />
                            <span className="uppercase tracking-widest text-sm">{pageData.location}</span>
                            <span className="mx-2 text-gray-300">|</span>
                            <span className="text-gray-600 font-medium">{pageData.serviceCategory}</span>
                        </div>

                        <p className="text-[#134698] font-bold text-lg mb-4 italic">
                            {pageData.shortDescription}
                        </p>

                        <div
                            className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-6"
                            dangerouslySetInnerHTML={{ __html: pageData.postDescription }}
                        />
                    </motion.div>

                    {/* Gallery Side */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            {pageData.galleryImages.map((img: any, idx: number) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="relative overflow-hidden rounded-xl group cursor-pointer shadow-lg"
                                    onClick={() => setSelectedImage({ ...img, url: `${baseUrl}${img.url}` })}
                                >
                                    <img
                                        src={`${baseUrl}${img.url}`}
                                        alt={img.altTag || `Gallery ${idx + 1}`}
                                        className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="bg-white/90 p-2 rounded-full transform scale-0 group-hover:scale-100 transition-transform">
                                            <CheckCircle className="w-5 h-5 text-[#134698]" />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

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
                            className="relative max-w-5xl w-full"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.altTag}
                                className="w-full h-auto rounded-lg shadow-2xl"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DynamicLocationPage;
