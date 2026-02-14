import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, lazy, Suspense } from "react";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Floating / UI (Keep these non-lazy as they're always needed)
import CustomCursor from "@/components/CustomCursor";
import SocialSidebar from "@/components/ui/SocialSidebar";
import CallFloat from "@/components/ui/Chatbot";
import BookingFloat from "@/components/layout/BookingFloat";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import SeoHelmet from "@/components/SeoHelmet";
import { HelmetProvider } from 'react-helmet-async';
import SmoothScroll from "@/components/SmoothScroll";

// Loading Component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Lazy load all pages
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));

// About
const About = lazy(() => import("./pages/About"));
const BrandApproach = lazy(() => import("./pages/about/BrandApproach"));
const Infrastructure = lazy(() => import("./pages/about/Infrastructure"));
const Associates = lazy(() => import("./pages/about/Associates"));
const Team = lazy(() => import("./pages/about/Team"));

// Services
const Services = lazy(() => import("./pages/Services"));
const RetailInterior = lazy(() => import("./pages/services/RetailInterior"));
const CorporateInterior = lazy(() => import("./pages/services/CorporateInterior"));
const RestaurantInterior = lazy(() => import("./pages/services/RestaurantInterior"));
const ShopInShop = lazy(() => import("./pages/services/ShopInShop"));
const RetailDisplay = lazy(() => import("./pages/services/RetailDisplay"));
const AcrylicDisplay = lazy(() => import("./pages/services/AcrylicDisplay"));
const Gondolas = lazy(() => import("./pages/services/Gondolas"));
const WindowDisplay = lazy(() => import("./pages/services/WindowDisplay"));
const RetailKiosk = lazy(() => import("./pages/services/RetailKiosk"));
const MobileBooth = lazy(() => import("./pages/services/MobileBooth"));
const Signage = lazy(() => import("./pages/services/Signage"));
const Exhibitions = lazy(() => import("./pages/services/Exhibitions"));
const OfficeInterior = lazy(() => import("./pages/services/OfficeInterior"));
const ModularWorkstation = lazy(() => import("./pages/services/ModularWorkstation"));
const MDCabin = lazy(() => import("./pages/services/MDCabin"));
const OfficeChairs = lazy(() => import("./pages/services/OfficeChairs"));

// Portfolio
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Retail = lazy(() => import("./pages/portfolio/interior-portfolio/RetailInterior"));
const Corporate = lazy(() => import("./pages/portfolio/interior-portfolio/CorporateInterior"));
const Restaurant = lazy(() => import("./pages/portfolio/interior-portfolio/Restaurant"));
const ShopPage = lazy(() => import("./pages/portfolio/interior-portfolio/ShopPage"));

const RetailMerchandising = lazy(() => import("./pages/portfolio/merchnadising/RetailMerchandising"));
const AcrylicTableTops = lazy(() => import("./pages/portfolio/merchnadising/AcrylicTableTops"));
const GandolaImages = lazy(() => import("./pages/portfolio/merchnadising/GondolaImages"));
const WindowImages = lazy(() => import("./pages/portfolio/merchnadising/WindowImages"));

const RetailKioskoImages = lazy(() => import("./pages/portfolio/kiosko/RetailKioskoImages"));
const MobileBoothImages = lazy(() => import("./pages/portfolio/kiosko/MobileBoothImages"));

const SignageImages = lazy(() => import("./pages/portfolio/signage/SignageImages"));
const EventsExhibition = lazy(() => import("./pages/portfolio/signage/EventsExhibition"));

const ModularWork = lazy(() => import("./pages/portfolio/office-interior/ModularWork"));
const MdCabin = lazy(() => import("./pages/portfolio/office-interior/MdCabin"));
const OfficeChair = lazy(() => import("./pages/portfolio/office-interior/OfficeChair"));

const ModularKitchen = lazy(() => import("./pages/portfolio/furniture-portfolio/ModularKitchen"));
const ModularLcdUnit = lazy(() => import("./pages/portfolio/furniture-portfolio/ModularLcdUnit"));
const ModularWardrobe = lazy(() => import("./pages/portfolio/furniture-portfolio/ModularWardrobe"));
const SofasImages = lazy(() => import("./pages/portfolio/furniture-portfolio/SofasImages"));

const Video = lazy(() => import("./pages/portfolio/videos/Video"));
const ImagesGallery = lazy(() => import("./pages/portfolio/ImagesGallery"));

// Other
const Clients = lazy(() => import("./pages/Clients"));
const Career = lazy(() => import("./pages/Career"));
const Blogs = lazy(() => import("./pages/Blogs"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const DownloadsPage = lazy(() => import("./pages/downloads/DownloadsPage"));
const DynamicLocationPage = lazy(() => import("./pages/DynamicLocationPage"));

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
      offset: 120,
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />
        <Toaster />
        <HelmetProvider>
          <SmoothScroll>
            <BrowserRouter>
              <SeoHelmet />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Index />} />

                  {/* About */}
                  <Route path="/about" element={<About />} />
                  <Route path="/about/brand-approach" element={<BrandApproach />} />
                  <Route path="/about/infrastructure" element={<Infrastructure />} />
                  <Route path="/about/associates" element={<Associates />} />
                  <Route path="/about/team" element={<Team />} />

                  {/* Services */}
                  <Route path="/services" element={<Services />} />
                  <Route path="/services/retail-interior" element={<RetailInterior />} />
                  <Route path="/services/corporate-interior" element={<CorporateInterior />} />
                  <Route path="/services/restaurant-interior" element={<RestaurantInterior />} />
                  <Route path="/services/shop-in-shop" element={<ShopInShop />} />
                  <Route path="/services/retail-display" element={<RetailDisplay />} />
                  <Route path="/services/acrylic-display" element={<AcrylicDisplay />} />
                  <Route path="/services/gondolas" element={<Gondolas />} />
                  <Route path="/services/window-display" element={<WindowDisplay />} />
                  <Route path="/services/retail-kiosk" element={<RetailKiosk />} />
                  <Route path="/services/mobile-booth" element={<MobileBooth />} />
                  <Route path="/services/signage" element={<Signage />} />
                  <Route path="/services/exhibitions" element={<Exhibitions />} />
                  <Route path="/services/office-interior" element={<OfficeInterior />} />
                  <Route path="/services/modular-workstation" element={<ModularWorkstation />} />
                  <Route path="/services/md-cabin" element={<MDCabin />} />
                  <Route path="/services/office-chairs" element={<OfficeChairs />} />

                  {/* Portfolio */}
                  <Route path="/portfolio/interior/retail-interior" element={<Retail />} />
                  <Route path="/portfolio/interior/corporate-interior" element={<Corporate />} />
                  <Route path="/portfolio/interior/restaurant-interior" element={<Restaurant />} />
                  <Route path="/portfolio/interior/shops-in-shops" element={<ShopPage />} />

                  <Route path="/portfolio/merchandising/merchandising-images" element={<RetailMerchandising />} />
                  <Route path="/portfolio/merchandising/acrylic-images" element={<AcrylicTableTops />} />
                  <Route path="/portfolio/merchandising/gandola-images" element={<GandolaImages />} />
                  <Route path="/portfolio/merchandising/window-display-images" element={<WindowImages />} />

                  <Route path="/portfolio/kiosk/kiosk-images" element={<RetailKioskoImages />} />
                  <Route path="/portfolio/kiosk/booth-images" element={<MobileBoothImages />} />

                  <Route path="/portfolio/signage/signage-portfolio" element={<SignageImages />} />
                  <Route path="/portfolio/signage/exhibition-events-portfolio" element={<EventsExhibition />} />

                  <Route path="/portfolio/office-interior/modular-images" element={<ModularWork />} />
                  <Route path="/portfolio/office-interior/md-cabin-images" element={<MdCabin />} />
                  <Route path="/portfolio/office-interior/office-chairs-images" element={<OfficeChair />} />

                  <Route path="/portfolio/furniture/wardrobes-images" element={<ModularWardrobe />} />
                  <Route path="/portfolio/furniture/kitchen-images" element={<ModularKitchen />} />
                  <Route path="/portfolio/furniture/lcd-unit-images" element={<ModularLcdUnit />} />
                  <Route path="/portfolio/furniture/sofas-images" element={<SofasImages />} />

                  <Route path="/portfolio/videos" element={<Video />} />
                  <Route path="/gallery/:slug" element={<ImagesGallery />} />

                  {/* Dynamic Portfolio Routes - Must be after specific routes */}
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/portfolio/:category" element={<Portfolio />} />
                  <Route path="/portfolio/:category/:subcategory" element={<Portfolio />} />

                  <Route path="/downloads" element={<DownloadsPage />} />

                  <Route path="/clients" element={<Clients />} />
                  <Route path="/career" element={<Career />} />
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="/blogs/:id" element={<BlogDetail />} />
                  <Route path="/contact" element={<Contact />} />

                  {/* Dynamic Pages (Catch-all for custom slugs) */}
                  <Route path="/:slug" element={<DynamicLocationPage />} />

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>

              {/* Floating UI */}
              <CustomCursor />
              <WhatsAppFloat />
              <SocialSidebar />
              <CallFloat />
              <BookingFloat />
            </BrowserRouter>
          </SmoothScroll>
        </HelmetProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
