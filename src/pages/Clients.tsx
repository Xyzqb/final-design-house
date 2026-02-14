import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
} from "framer-motion";



import { api } from "@/lib/api";
import AOS from "aos";
import "aos/dist/aos.css";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";

interface Client {
  _id: string;
  name: string;
  url: string;
  image: string;
  altText?: string;
  status: string;
  showOnHomepage: boolean;
}

// ✅ TABLE-STYLE LOGO CARD
const LogoCard = ({ client, index }: { client: Client; index: number }) => {
  const CardContent = (
    <>
      {/* TABLE HEADER */}
      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-r from-slate-100 to-gray-50 border-b border-slate-200 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>

      {/* LOGO CONTAINER */}
      <div className="h-full w-full flex items-center justify-center px-6 pt-8">
        <img
          src={`${import.meta.env.VITE_API_URL}${client.image}`}
          alt={client.altText || client.name}
          className="max-h-[70px] max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* BOTTOM BORDER */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-60 group-hover:via-[#DE802B] transition-all duration-300" />
    </>
  );

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group"
    >
      {client.url && client.url !== "#" ? (
        <a
          href={client.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative h-[130px] rounded-lg border border-slate-300 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#DE802B]/40"
        >
          {CardContent}
        </a>
      ) : (
        <div className="relative h-[130px] rounded-lg border border-slate-300 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#DE802B]/40">
          {CardContent}
        </div>
      )}
    </motion.div>
  );
};

// ✅ MARQUEE CARD
const LogoMarqueeCard = ({ client }: { client: Client }) => {
  const CardContent = (
    <img
      src={`${import.meta.env.VITE_API_URL}${client.image}`}
      alt={client.altText || client.name}
      className="max-w-full max-h-16 object-contain transition-all duration-300 group-hover:scale-110"
      loading="lazy"
    />
  );

  return (
    <div className="flex-shrink-0" style={{ width: "180px" }}>
      {client.url && client.url !== "#" ? (
        <a
          href={client.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center h-24 px-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-[#DE802B]/20 transition-all duration-300"
        >
          {CardContent}
        </a>
      ) : (
        <div className="group flex items-center justify-center h-24 px-6 bg-white rounded-xl shadow-sm border border-gray-100">
          {CardContent}
        </div>
      )}
    </div>
  );
};

const Clients = () => {

  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ FETCH ACTIVE CLIENTS
  useEffect(() => {
    const fetchClients = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/api/client/active");

        if (response.data.success) {
          setClients(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch clients:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClients();
  }, []);



  // ✅ AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
    });
  }, []);

  // ✅ PATH VARIANTS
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

  // ✅ MARQUEE MOTION
  const [containerWidth, setContainerWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);
  const animationRef = useRef<any>(null);

  useEffect(() => {
    const calculateWidth = () => {
      if (!marqueeRef.current) return;
      const width = marqueeRef.current.scrollWidth / 2;
      setContainerWidth(width);
    };

    calculateWidth();
    window.addEventListener("resize", calculateWidth);

    return () => window.removeEventListener("resize", calculateWidth);
  }, [clients]);

  useEffect(() => {
    if (!containerWidth) return;

    if (!isHovered) {
      animationRef.current?.stop();
      animationRef.current = animate(x, [0, -containerWidth], {
        duration: 80,
        repeat: Infinity,
        ease: "linear",
        repeatType: "loop",
      });
    } else {
      animationRef.current?.stop();
    }

    return () => animationRef.current?.stop();
  }, [containerWidth, isHovered, x]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Topbar />
      <Navbar />

      {/* HERO SECTION */}
      <DynamicHero
        pageName="Our Clients"
        fallbackImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80"
      />

      {/* TABLE-STYLE CLIENTS SECTION */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50 to-white" />

        <div className="max-w-7xl mx-auto space-y-14">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left mb-12"
            data-aos="fade-up"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#134698]"></div>
              <span className="text-sm md:text-base uppercase tracking-[0.35em] text-[#134698] font-bold">
                OUR CLIENTS
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#134698]"></div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-2xl md:text-3xl lg:text-4xl font-serif mb-5 leading-tight text-gray-900"
            >
              Our Client{" "}
              <span className="text-[#DE802B] relative inline-block">
                Portfolio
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
              A curated collection of industry leaders and premium brands that
              trust us with their vision
            </p>
          </motion.div>

          {/* LOADING STATE */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : clients.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No clients found</p>
            </div>
          ) : (
            <>
              {/* TABLE-STYLE GRID */}
              <div
                className="bg-white rounded-xl border border-slate-300 shadow-md overflow-hidden"
                data-aos="fade-up"
              >
                {/* TABLE HEADER */}
                <div
                  className="bg-[#DE802B] p-4"
                  style={{ backgroundColor: "#DE802B" }}
                >
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-1"></div>
                    <div className="col-span-3"></div>
                    <div className="col-span-5"></div>
                    <div className="col-span-3"></div>
                  </div>
                </div>

                {/* TABLE BODY - LOGOS GRID */}
                <div className="p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                    {clients.map((client, i) => (
                      <LogoCard key={client._id} client={client} index={i} />
                    ))}
                  </div>
                </div>

                {/* TABLE FOOTER */}
                <div className="bg-slate-100 border-t border-slate-300 p-4">
                  <div className="flex justify-between items-center text-sm text-slate-600">
                    <div>
                      Showing {clients.length} of {clients.length} clients
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>All Active</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* MARQUEE */}
              <div
                className="relative w-full border-t border-b border-gray-500"
                data-aos="fade-up"
              >
                <div className="pointer-events-none absolute top-0 left-0 h-full w-24 md:w-32 bg-gradient-to-r from-white to-transparent z-10" />
                <div className="pointer-events-none absolute top-0 right-0 h-full w-24 md:w-32 bg-gradient-to-l from-white to-transparent z-10" />

                <div
                  className="overflow-hidden py-8"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <motion.div
                    ref={marqueeRef}
                    className="flex gap-6 md:gap-8 items-center"
                    style={{ x }}
                  >
                    {[...clients, ...clients].map((client, index) => (
                      <LogoMarqueeCard
                        key={`${client._id}-${index}`}
                        client={client}
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Clients;