import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, Variants } from "framer-motion";

import { useRef, useEffect, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Share2,
  BookmarkPlus,
  Tag,
  ArrowRight
} from "lucide-react";
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import { api } from "@/lib/api";
import DynamicHero from "@/components/layout/DynamicHero";


const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();


  // State
  const [post, setPost] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reading progress
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);


  // SVG Path Animation Variants
  const pathVariants: Variants = {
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


  // Format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };


  // Fetch blog details
  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch blog by slug
        const blogResponse = await api.get(`/api/blogs/slug/${id}`);

        if (blogResponse.data.success) {
          setPost(blogResponse.data.data);

          // Fetch related blogs
          const relatedResponse = await api.get(`/api/blogs/slug/${id}/related?limit=3`);
          if (relatedResponse.data.success) {
            setRelatedBlogs(relatedResponse.data.data);
          }
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError(err.response?.data?.message || "Failed to load blog");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      window.scrollTo(0, 0);
      fetchBlogDetails();
    }
  }, [id]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Topbar />
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <div className="w-16 h-16 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error || !post) {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Topbar />
        <Navbar />

        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h1 className="text-4xl font-bold mb-4 text-charcoal">
              Blog Not Found
            </h1>
            <p className="text-muted-foreground mb-6">
              {error || "The article you're looking for doesn't exist."}
            </p>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#134698] to-[#DE802B] text-white rounded-lg hover:shadow-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Blogs
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Topbar />
      <Navbar />

      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#134698] to-[#DE802B] z-50"
        style={{ width: progressWidth }}
      />

      {/* Hero Section */}
      {/* HERO SECTION */}
      <DynamicHero
        pageName={post.title}
        fallbackImage={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${post.image}`}
      />


      {/* Main Content */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          {/* Blog Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
              <span className="flex items-center gap-2">
                <User size={16} />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {formatDate(post.publishedAt || post.createdAt)}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime}
              </span>
              <span className="flex items-center gap-2 bg-[#134698]/10 text-[#134698] px-3 py-1 rounded-full">
                <Tag size={14} />
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              {post.title}
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              {post.excerpt}
            </p>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mb-8 pb-6 border-b">
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
                <Share2 size={16} />
                Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all">
                <BookmarkPlus size={16} />
                Save
              </button>
            </div>
          </div>

          {/* Content */}
          <motion.article
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <style>{`
              .prose h2 {
                color: #1a1a1a;
                font-weight: 700;
                font-size: 1.75rem;
                margin-top: 2.5rem;
                margin-bottom: 1rem;
                position: relative;
                padding-bottom: 0.5rem;
              }
              .prose h2::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 0;
                width: 60px;
                height: 3px;
                background: linear-gradient(to right, #DE802B, #134698);
                border-radius: 2px;
              }
              .prose p {
                color: #666;
                line-height: 1.8;
                margin-bottom: 1.5rem;
              }
              .prose a {
                color: #134698;
                text-decoration: none;
                border-bottom: 2px solid #DE802B;
              }
              .prose a:hover {
                color: #DE802B;
              }
            `}</style>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </motion.article>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <motion.div
              className="mt-12 pt-8 border-t border-gray-200"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-all cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Continue Reading Section */}
      {relatedBlogs.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-left mb-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 mb-3"
              >
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#134698]"></div>
                <span className="text-sm md:text-base uppercase tracking-[0.35em] text-[#134698] font-bold">
                  CONTINUE READING
                </span>
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#134698]"></div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-2xl md:text-3xl font-serif mb-2 leading-tight text-gray-900"
              >
                More{" "}
                <span className="text-[#DE802B] relative inline-block">
                  Articles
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

              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Discover more insights and stories from our blog
              </p>
            </motion.div>

            {/* Articles Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedBlogs.map((blog, idx) => (
                <motion.article
                  key={blog._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-white border-2 border-gray-200 overflow-hidden hover:shadow-2xl hover:border-[#134698] transition-all duration-300"
                >
                  <Link to={`/blogs/${blog.slug}`} className="block">
                    {/* Image Container */}
                    <div className="relative overflow-hidden aspect-[16/9]">
                      <img
                        src={`${import.meta.env.VITE_API_URL || "http://localhost:5000"}${blog.image}`}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1 bg-white/95 backdrop-blur-sm text-[#134698] text-xs font-semibold uppercase tracking-wide shadow-md">
                          {blog.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-slate-500 mb-2.5 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#DE802B]" />
                          {formatDate(blog.publishedAt || blog.createdAt)}
                        </span>
                        <span>•</span>
                        <span>{blog.readTime}</span>
                      </div>

                      <h3 className="text-lg font-bold text-[#134698] mb-2.5 uppercase tracking-wide group-hover:text-[#DE802B] transition-colors duration-300">
                        {blog.title}
                      </h3>

                      <p className="text-slate-600 text-sm leading-relaxed mb-3.5">
                        {blog.excerpt}
                      </p>

                      <div className="flex items-center text-[#DE802B] text-sm font-bold gap-1 group-hover:gap-2 transition-all duration-300 uppercase tracking-wide">
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogDetail;