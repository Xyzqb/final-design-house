import {
  LayoutDashboard,
  FileText,
  Folder,
  Image,
  Users,
  User,
  Briefcase,
  BookOpen,
  Images,
  Lock,
  Settings,
  CalendarCheck,
  Building2,
  Info,
  ShieldCheck,
  UserCheck,
  MessageSquare, // NEW ICON FOR CONTACT
  HelpCircle,
  TrendingUp,
  Share2,
} from "lucide-react";

export const menuItems = [
  /* ================= DASHBOARD ================= */
  {
    type: "item",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  /* ================= HOME SECTION ================= */
  {
    type: "heading",
    label: "Home Section",
  },

  {
    type: "item",
    label: "Home Slider",
    icon: Images,
    path: "/carousel",
  },

  {
    type: "item",
    label: "About Us",
    icon: Info,
    path: "/about-us",
  },
  {
    type: "item",
    label: "How We Work",
    icon: HelpCircle,
    path: "/how-we-work",
  },
  {
    type: "item",
    label: "Featured Services",
    icon: Briefcase,
    path: "/featured-services",
  },
  {
    type: "item",
    label: "Stats Counter",
    icon: TrendingUp,
    path: "/stats-counter",
  },
  {
    type: "dropdown",
    label: "Our Clients",
    icon: Building2,
    children: [
      { label: "Add Clients", path: "/add-clients" },
      { label: "Clients List", path: "/clients-list" },
    ],
  },
  {
    type: "dropdown",
    label: "Testimonials",
    icon: Users,
    children: [
      { label: "Add Testimonials", path: "/add-testimonials" },
      { label: "Testimonials List", path: "/testimonials-list" },
    ],
  },

  {
    type: "heading",
    label: "About Section",
  },
  {
    type: "item",
    label: "Why Choose Us",
    icon: HelpCircle,
    path: "/why-choose-us",
  },
  {
    type: "item",
    label: "What We Do",
    icon: Briefcase,
    path: "/what-we-do",
  },
  {
    type: "item",
    label: "Our Team",
    icon: Users,
    path: "/our-team",
  },

  {
    type: "item",
    label: "Book Meeting",
    icon: CalendarCheck,
    path: "/enquiry-list",
  },

  // ✅ NEW: CONTACT REQUESTS
  {
    type: "item",
    label: "Contact Requests",
    icon: MessageSquare,
    path: "/contact-list",
  },


  /* ================= PAGE SECTION ================= */
  {
    type: "heading",
    label: "Page Section",
  },


  {
    type: "dropdown",
    label: "Page Details",
    icon: BookOpen,
    children: [
      {
        label: "Create a Page",
        path: "/create-a-page",
      },
      {
        label: "Page List",
        path: "/page-list",
      },
    ],
  },

  {
    type: "item",
    label: "Upload PDF",
    icon: FileText,
    path: "/upload-pdf",
  },

  /* ================= MEDIA SECTION ================= */
  {
    type: "heading",
    label: "Media Section",
  },

  {
    type: "dropdown",
    label: "Portfolio Gallery",
    icon: Image,
    children: [
      { label: "Gallery Category", path: "/gallery-category" },
      { label: "Add Gallery Images", path: "/add-gallery-images" },
      { label: "Gallery Images List", path: "/gallery-list" },
    ],
  },

  /* ================= SERVICES SECTION ================= */
  {
    type: "heading",
    label: "Services Section",
  },

  {
    type: "dropdown",
    label: "Our Projects",
    icon: Briefcase,
    children: [
      { label: "Add Projects", path: "/add-projects" },
      { label: "Projects List", path: "/projects-list" },
    ],
  },

  {
    type: "dropdown",
    label: "Blogs",
    icon: FileText,
    children: [
      { label: "Add Blogs", path: "/add-blogs" },
      { label: "Blogs List", path: "/blogs-list" },
    ],
  },





  {
    type: "dropdown",
    label: "Facilities & Infrastructure",
    icon: Folder,
    children: [
      { label: "Add Facilities", path: "/add-facilities" },
      { label: "Facilities List", path: "/facilities-list" },
    ],
  },

  /* ================= CAREER SECTION ================= */
  {
    type: "heading",
    label: "Career Section",
  },

  {
    type: "dropdown",
    label: "Vacancy",
    icon: Briefcase,
    children: [
      { label: "Add Requirements", path: "/add-vacancy" },
      { label: "Vacancy List", path: "/vacancy-list" },
      { label: "Career List", path: "/career-list" },
    ],
  },

  /* ================= MARKETING SECTION ================= */
  {
    type: "heading",
    label: "Marketing Section",
  },

  {
    type: "dropdown",
    label: "Corporate Clients",
    icon: Building2,
    children: [
      { label: "Add Corporate Clients", path: "/add-corporate-clients" },
      { label: "Corporate Clients List", path: "/corporate-clients-list" },
    ],
  },

  {
    type: "dropdown",
    label: "Individual Clients",
    icon: User,
    children: [
      { label: "Individual Profile", path: "/profiles" },
      { label: "Add Individual Clients", path: "/add-individual-clients" },
      { label: "Individual Clients List", path: "/individual-clients-list" },
    ],
  },

  /* ================= BACKGROUND IMAGES SECTION ================= */
  {
    type: "heading",
    label: "Background Images Section",
  },
  {
    type: "item",
    label: "Background Images",
    icon: Images,
    path: "/hero-images",
  },


  /* ================= SEO SECTION ================= */
  {
    type: "heading",
    label: "SEO Section",
  },
  {
    type: "dropdown",
    label: "SEO Manager",
    icon: TrendingUp,
    children: [
      { label: "Add Meta", path: "/add-meta" },
      { label: "Meta List", path: "/meta-list" },

    ],
  },
  {
    type: "item",
    label: "Social Media",
    icon: Share2,
    path: "/social-media",
  },

  /* ================= SETTINGS SECTION ================= */
  {
    type: "heading",
    label: "Account Section",
  },
  {
    type: "item",
    label: "Manage Admin Users",
    icon: ShieldCheck,
    path: "/admin-users",
  },
  {
    type: "item",
    label: "Change Password",
    icon: Lock,
    path: "/change-password",
  },

  {
    type: "item",
    label: "Settings",
    icon: Settings,
    path: "/settings",
  },
];