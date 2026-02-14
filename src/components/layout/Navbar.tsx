import { useState, useEffect } from "react";
import { ChevronDown, FileText, Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Label } from "recharts";
import { useSettings } from "@/hooks/useSettings";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    dropdown: [
      {
        label: "Interiors",
        subItems: [
          { label: "Retail Interior", href: "/services/retail-interior" },
          { label: "Corporate Interior", href: "/services/corporate-interior" },
          { label: "Restaurant Interior", href: "/services/restaurant-interior" },
          { label: "Shop in Shops", href: "/services/shop-in-shop" },
        ],
      },
      {
        label: "Merchandising",
        subItems: [
          { label: "Retail Display Merchandising", href: "/services/retail-display" },
          { label: "Acrylic Display", href: "/services/acrylic-display" },
          { label: "Gondolas", href: "/services/gondolas" },
          { label: "Window Display", href: "/services/window-display" },
        ],
      },
      {
        label: "Kiosk",
        subItems: [
          { label: "Retail Kiosk", href: "/services/retail-kiosk" },
          { label: "Mobile Booth", href: "/services/mobile-booth" },
        ],
      },
      { label: "Signage", href: "/services/signage" },
      { label: "Exhibitions & Events", href: "/services/exhibitions" },
      {
        label: "Office Interior",
        subItems: [
          { label: "Modular Work Station", href: "/services/modular-workstation" },
          { label: "MD Cabin", href: "/services/md-cabin" },
          { label: "Chairs", href: "/services/office-chairs" },
        ],
      },
      {
        label: "Furniture",
        subItems: [
          { label: "Wardrobe", href: "/services/wardrobe" },
          { label: "Kitchen", href: "/services/kitchen" },
          { label: "LCD Unit", href: "/services/lcd-unit" },
          { label: "Dressing Table", href: "/services/dressing-table" },
          { label: "Sofas", href: "/services/sofas" },
        ],
      },
    ],
  },
  { label: "Our Clients", href: "/clients" },
  { label: "Career", href: "/career" },
  { label: "Blogs", href: "/blogs" },
  {
    label: "Portfolio",
    alignRight: true,
    dropdown: [
      {
        label: "Interiors Portfolio",
        subItems: [
          { label: "Retail Interior Images", href: "/portfolio/interior/retail-interior" },
          { label: "Corporate Interior Images", href: "/portfolio/interior/corporate-interior" },
          { label: "Restaurant Interior Images", href: "/portfolio/interior/restaurant-interior" },
          { label: "Shop in Shop Images", href: "/portfolio/interior/shops-in-shops" },
        ],
      },
      {
        label: "Merchandising Portfolio",
        subItems: [
          { label: "Retail Merchandising Images", href: "/portfolio/merchandising/merchandising-images" },
          { label: "Acrylic Table Tops Images", href: "/portfolio/merchandising/acrylic-images" },
          { label: "Gondola Displays Images", href: "/portfolio/merchandising/gandola-images" },
          { label: "Window Displays Images", href: "/portfolio/merchandising/window-display-images" },
        ],
      },
      {
        label: "Kiosk Portfolio",
        subItems: [
          { label: "Retail Kiosks Images", href: "/portfolio/kiosk/kiosk-images" },
          { label: "Mobile Booths Images", href: "/portfolio/kiosk/booth-images" },
        ],
      },
      {
        label: "Signage Portfolio Images", href: "/portfolio/signage/signage-portfolio"
      },
      {
        label: "Exhibition & Events Portfolio", href: "/portfolio/signage/exhibition-events-portfolio"
      },
      {
        label: "Office Interior Portfolio",
        subItems: [
          { label: "Modular Work Station Images", href: "/portfolio/office-interior/modular-images" },
          { label: "MD Cabin Images", href: "/portfolio/office-interior/md-cabin-images" },
          { label: "Office Chairs Images", href: "/portfolio/office-interior/office-chairs-images" },
        ],
      },
      {
        label: "Furniture Portfolio",
        subItems: [
          { label: "Modular Wardrobes Images", href: "/portfolio/furniture/wardrobes-images" },
          { label: "Modular Kitchen Images", href: "/portfolio/furniture/kitchen-images" },
          { label: "Modular LCD Units Images", href: "/portfolio/furniture/lcd-unit-images" },
          { label: "Sofas Images", href: "/portfolio/furniture/sofas-images" },
        ],
      },
      {
        label: "Videos", href: "/portfolio/videos"
      },
    ],
  },
  {
    label: "Downloads",
    alignRight: true,
    dropdown: [
      {
        label: "E-Brochure",
        href: "#",
        subItems: [
          {
            label: "Modular Furniture",
            href: "/downloads/ebrochures/Modular Furniture.pdf",
            isPdf: true,
          },
          {
            label: "Office Furniture",
            href: "/downloads/ebrochures/office furniture.pdf",
            isPdf: true,
          },
          {
            label: "Modular Kitchen",
            href: "/downloads/ebrochures/Modular Kitchen.pdf",
            isPdf: true,
          },
          {
            label: "Spa & Panchkula",
            href: "/downloads/ebrochures/e-broucher.pdf",
            isPdf: true,
          },
        ],
      },
      {
        label: "Newsletter",
        href: "#",
        subItems: [
          {
            label: "Corporate Interior",
            href: "/downloads/newsletter/corprate_nov.pdf",
            isPdf: true,
          },
          {
            label: "Residential Interior",
            href: "/downloads/newsletter/residential_nov.pdf",
            isPdf: true,
          },
        ],
      },
      {
        label: "Company Profile",
        href: "/downloads/dhipl-profile.pdf",
        isPdf: true,
      },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

const SCROLL_THRESHOLD = 20;



const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedItems, setMobileExpandedItems] = useState({});
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileItem = (label) => {
    setMobileExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };



  const dropdownVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: isScrolled ? 0 : 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ease-in-out bg-white/95 backdrop-blur-md shadow-sm ${isScrolled ? "top-0" : "top-[48px]"
          }`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-[72px] grid grid-cols-[auto_1fr_auto] items-center">
          {/* Logo */}
          <a href="/" className="flex items-center z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="flex items-center"
            >
              <img
                src={settings?.logo ? `${import.meta.env.VITE_API_URL || "http://localhost:5000"}${settings.logo}` : "/logo.webp"}
                alt="Design House"
                className="h-14 w-auto"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/150x60?text=Design+House";
                }}
              />
            </motion.div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex justify-center items-center gap-7 whitespace-nowrap">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => {
                  setActiveDropdown(null);
                  setActiveSubDropdown(null);
                }}
              >
                {item.href && !item.dropdown ? (
                  <a
                    href={item.href}
                    className="text-[12px] uppercase tracking-[0.08em] font-medium transition-all duration-300 relative group text-black/75 hover:text-black"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full bg-[#134698]" />
                  </a>
                ) : (
                  <button
                    className="flex items-center gap-1 text-[12px] uppercase tracking-[0.08em] font-medium transition-all duration-300 relative group text-black/75 hover:text-black"
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${activeDropdown === item.label ? "rotate-180" : ""
                          }`}
                      />
                    )}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full bg-[#134698]" />
                  </button>
                )}

                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.label && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className={`absolute top-full pt-4 ${item.alignRight ? "right-0" : "left-0"}`}
                    >
                      <div className="bg-[#F4EFEA] rounded-xl shadow-xl border border-black/5 py-3 min-w-[230px]">
                        {item.dropdown.map((subItem, idx) => (
                          <div
                            key={idx}
                            className="relative"
                            onMouseEnter={() =>
                              subItem.subItems &&
                              setActiveSubDropdown(subItem.label)
                            }
                            onMouseLeave={() => setActiveSubDropdown(null)}
                          >
                            {subItem.href ? (
                              <a
                                href={subItem.href}
                                className="flex items-center justify-between px-5 py-2.5 text-[13px] font-medium text-black/70 hover:text-[#134698] hover:bg-white/60 rounded-md transition group"
                              >
                                <span className="relative">
                                  {subItem.label}
                                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#DE802B] transition-all duration-300 group-hover:w-full" />
                                </span>
                                {subItem.subItems && (
                                  <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-gray-500" />
                                )}
                              </a>
                            ) : (
                              <button
                                className="flex items-center justify-between px-5 py-2.5 text-[13px] font-medium text-black/70 hover:text-[#134698] hover:bg-white/60 rounded-md transition group w-full"
                              >
                                <span className="relative">
                                  {subItem.label}
                                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#DE802B] transition-all duration-300 group-hover:w-full" />
                                </span>
                                {subItem.subItems && (
                                  <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-gray-500" />
                                )}
                              </button>
                            )}

                            {subItem.subItems &&
                              activeSubDropdown === subItem.label && (
                                <motion.div
                                  variants={dropdownVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="exit"
                                  className="absolute left-full top-0 ml-1"
                                >
                                  <div className="bg-[#134698] rounded-xl shadow-lg border border-black/5 py-2 min-w-[190px]">
                                    {subItem.subItems.map((subsub, subIdx) => (
                                      <button
                                        key={subIdx}
                                        onClick={() => {
                                          if (subsub.isPdf) {
                                            window.open(subsub.href, "_blank", "noopener,noreferrer");
                                          } else {
                                            window.location.href = subsub.href; // ✅ same tab
                                          }
                                        }}
                                        className="block w-full text-left px-5 py-2 text-[13px] font-medium text-white hover:text-[#DE802B] hover:bg-white/10 transition-all"
                                      >
                                        {subsub.label}
                                      </button>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Side: Company Profile Button + Mobile Menu */}
          <div className="flex items-center gap-3">

            {/* Mobile Menu Toggle - Styled Hamburger */}
            <button
              className="lg:hidden relative group p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-[#134698] transition-all origin-center"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-full h-0.5 bg-[#DE802B] transition-all"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-[#134698] transition-all origin-center"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Opens from LEFT */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white shadow-2xl z-50 lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Header with Close Button */}
                <div className="flex items-center justify-between p-6 border-b-2 border-[#134698] bg-gradient-to-r from-[#134698]/5 to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-8 bg-gradient-to-b from-[#134698] to-[#DE802B]"></div>
                    <span className="text-lg font-bold tracking-wider uppercase text-[#134698]">
                      Menu
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 flex items-center justify-center border-2 border-[#DE802B] hover:bg-[#DE802B] hover:text-white transition-all group"
                  >
                    <X size={20} className="text-[#DE802B] group-hover:text-white" />
                  </button>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 overflow-y-auto py-6">
                  <div className="flex flex-col space-y-0 px-4">
                    {navItems.map((item) => (
                      <div key={item.label} className="border-b border-gray-100">
                        {item.href && !item.dropdown ? (
                          <a
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-sm uppercase tracking-[0.12em] font-semibold py-4 px-4 hover:text-[#134698] hover:bg-gray-50 transition-all block text-gray-700 border-l-2 border-transparent hover:border-[#DE802B]"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <div>
                            <button
                              onClick={() => toggleMobileItem(item.label)}
                              className="w-full flex items-center justify-between text-sm uppercase tracking-[0.12em] font-semibold py-4 px-4 text-gray-700 hover:text-[#134698] hover:bg-gray-50 border-l-2 border-transparent hover:border-[#DE802B] transition-all"
                            >
                              {item.label}
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${mobileExpandedItems[item.label]
                                  ? "rotate-180"
                                  : ""
                                  } text-[#DE802B]`}
                              />
                            </button>

                            {mobileExpandedItems[item.label] && (
                              <div className="ml-6 mb-4 space-y-2 pt-2 border-l-2 border-gray-200 pl-4">
                                {item.dropdown?.map((sub, idx) => (
                                  <div key={idx}>
                                    {sub.href ? (
                                      <a
                                        href={sub.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block px-3 py-2 text-xs font-semibold text-gray-600 hover:text-[#134698] hover:bg-gray-50 transition-all"
                                      >
                                        {sub.label}
                                      </a>
                                    ) : (
                                      <button
                                        className="block px-3 py-2 text-xs font-semibold text-gray-600 hover:text-[#134698] hover:bg-gray-50 transition-all w-full text-left"
                                      >
                                        {sub.label}
                                      </button>
                                    )}
                                    {sub.subItems.map((subsub, subIdx) => (
                                      <button
                                        key={subIdx}
                                        onClick={() => {
                                          if (subsub.isPdf) {
                                            window.open(subsub.href, "_blank", "noopener,noreferrer");
                                          } else {
                                            window.location.href = subsub.href; // ✅ same tab
                                          }
                                          setIsMobileMenuOpen(false);
                                        }}
                                        className="block w-full text-left text-xs text-gray-500 hover:text-[#DE802B] py-1.5 transition-all"
                                      >
                                        {subsub.label}
                                      </button>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer - Company Profile Button */}
                <div className="p-6 border-t-2 border-gray-200 bg-gradient-to-r from-gray-50 to-white space-y-4">

                  <div className="flex items-center justify-center gap-2">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#134698]"></div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                      Est. 1984
                    </p>
                    <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#134698]"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;