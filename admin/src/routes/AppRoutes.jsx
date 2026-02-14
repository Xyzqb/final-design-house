import { Routes, Route, Navigate } from "react-router-dom";

/* layouts */
import LoginPage from "../layout/LoginPage";
import AdminLayout from "../layout/AdminLayout";
import AdminUser from "../layout/AdminUser";

/* pages */
import Dashboard from "../pages/Dashboard";
import ChangePassword from "../pages/ChangePassword";
import Crosual from "../pages/HomeSlider";
import FestivalCarousel from "../pages/FestivalCarousel";
import EnquiryList from "../pages/EnquiryList";
import Remainder from "../pages/Remainder";

/* page */
import CreatePage from "../pages/CreatePage";
import PageList from "../pages/PageList";
import UploadPdf from "../pages/UploadPdf";

/* posts */
import Post from "../pages/CreatePost";
import PostList from "../pages/PostList";
import About from "../pages/About";
import HowWeWork from "../pages/HowWeWork";
import Services from "../pages/Services";
import StatsCounter from "../pages/StatsCounter";

/* gallery */
/* gallery */
import GalleryCategory from "../pages/portfolio-gallery/GalleryCategory";
import GalleryList from "../pages/portfolio-gallery/GalleryList";
import AddGalleryImages from "../pages/portfolio-gallery/AddGalleryImages";

/* testimonials */
import AddTestimonial from "../pages/testmonials/AddTestimonial";
import TestimonialsList from "../pages/testmonials/TestmonialList";

/* vacancy */
import AddVacancy from "../pages/vacancy/AddVacancy";
import VacancyList from "../pages/vacancy/VacancyList";
import CareerList from "../pages/vacancy/CareerList";

/* clients */
import AddClients from "../pages/clients/AddClients";
import ClientsList from "../pages/clients/ClientList";

/* projects */
import AddProject from "../pages/project/AddProject";
import ProjectList from "../pages/project/ProjectList";

/* blogs */
import AddBlogs from "../pages/Blogs/AddBlogs";
import BlogsList from "../pages/Blogs/BlogsList";

/* facilities */
import AddFacility from "../pages/facilities/AddFacility";
import FacilityList from "../pages/facilities/FacilityList";

/* corporate */
import AddCorporateClients from "../pages/corporate-clients/AddCorporateClients";
import CorporateList from "../pages/corporate-clients/CorporateClientsList";

/* individual */
import AddIndividualClients from "../pages/individuals/AddIndividualClients";
import IndividualClientList from "../pages/individuals/IndividualClientList";
import IndividualProfile from "../pages/individuals/IndividualProfile";

/* contact */
import ContactList from "../pages/ContactList"; // ✅ NEW IMPORT

/* seo */
import AddSeo from "../pages/seo/AddSeo";
import SeoList from "../pages/seo/SeoList";
import SocialMedia from "../pages/SocialMedia"; // ✅ IMPORT SOCIAL MEDIA PAGE
import WhyChooseUs from "../pages/WhyChooseUs";
import WhatWeDo from "../pages/WhatWeDo";
import OurTeam from "../pages/OurTeam";
import HeroImages from "../pages/HeroImages";


/* settings */
import Settings from "../pages/Settings";

/* 🔐 PROTECTION */
import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* 🔓 LOGIN (PUBLIC) */}
      <Route path="/login" element={<LoginPage />} />

      {/* 🔐 PROTECTED ADMIN ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<AdminLayout />}>
          <Route path="/about-us" element={<About />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/featured-services" element={<Services />} />
          <Route path="/stats-counter" element={<StatsCounter />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/our-team" element={<OurTeam />} />

          {/* default */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* dashboard */}
          <Route path="dashboard" element={<Dashboard />} />

          {/* posts */}
          <Route path="create-a-post" element={<Post />} />
          <Route path="post-list" element={<PostList />} />

          {/* pages */}
          <Route path="create-a-page" element={<CreatePage />} />
          <Route path="page-list" element={<PageList />} />
          <Route path="upload-pdf" element={<UploadPdf />} />

          {/* gallery */}
          <Route path="gallery-category" element={<GalleryCategory />} />
          <Route path="gallery-list" element={<GalleryList />} />
          <Route path="add-gallery-images" element={<AddGalleryImages />} />

          {/* testimonials */}
          <Route path="add-testimonials" element={<AddTestimonial />} />
          <Route path="testimonials-list" element={<TestimonialsList />} />

          {/* vacancy */}
          <Route path="add-vacancy" element={<AddVacancy />} />
          <Route path="vacancy-list" element={<VacancyList />} />
          <Route path="career-list" element={<CareerList />} />

          {/* clients */}
          <Route path="add-clients" element={<AddClients />} />
          <Route path="clients-list" element={<ClientsList />} />

          {/* projects */}
          <Route path="add-projects" element={<AddProject />} />
          <Route path="projects-list" element={<ProjectList />} />

          {/* facilities */}
          <Route path="add-facilities" element={<AddFacility />} />
          <Route path="facilities-list" element={<FacilityList />} />

          {/* blogs */}
          <Route path="add-blogs" element={<AddBlogs />} />
          <Route path="blogs-list" element={<BlogsList />} />

          {/* contact */}
          <Route path="contact-list" element={<ContactList />} /> {/* ✅ NEW ROUTE */}

          {/* seo */}
          <Route path="add-meta" element={<AddSeo />} />
          <Route path="meta-list" element={<SeoList />} />
          <Route path="social-media" element={<SocialMedia />} /> {/* ✅ SOCIAL MEDIA ROUTE */}

          {/* hero-images */}
          <Route path="hero-images" element={<HeroImages />} />
          <Route path="edit-hero-image/:id" element={<HeroImages />} />
          {/* Redirects for old routes to prevent blank screens after merge */}
          <Route path="add-hero-image" element={<Navigate to="/hero-images" replace />} />
          <Route path="hero-images-list" element={<Navigate to="/hero-images" replace />} />


          {/* corporate */}
          <Route path="add-corporate-clients" element={<AddCorporateClients />} />
          <Route path="corporate-clients-list" element={<CorporateList />} />

          {/* individual */}
          <Route path="add-individual-clients" element={<AddIndividualClients />} />
          <Route path="individual-clients-list" element={<IndividualClientList />} />
          <Route path="profiles" element={<IndividualProfile />} />

          {/* extra */}
          <Route path="change-password" element={<ChangePassword />} />
          <Route path="festival-carousels" element={<FestivalCarousel />} />
          <Route path="carousel" element={<Crosual />} />
          <Route path="enquiry-list" element={<EnquiryList />} />
          <Route path="remainder-list" element={<Remainder />} />
          <Route path="admin-users" element={<AdminUser />} />

          {/* settings */}
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}