import {
  Phone,
  Mail,
  UtensilsCrossed,
  Building2,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const Topbar = () => {
  const { settings, loading } = useSettings();

  const topbarPhone = settings?.phones?.find((p) => p.forTopbar)?.phone || "+91 9654900525";
  const topbarEmail = settings?.emails?.find((e) => e.forTopbar)?.email || "info@designhouse.co.in";

  if (loading) {
    return <div className="bg-[#0f172a] h-[50px] border-b border-blue-400/20 animate-pulse"></div>;
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-b border-blue-400/20 relative overflow-hidden">
      {/* Subtle background pattern (static) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Desktop View */}
        <div className="hidden lg:flex items-center justify-between py-2">
          {/* Left side - Contact Info */}
          <div className="flex items-center gap-6">
            {/* Phone */}
            <a
              href={`tel:${topbarPhone.replace(/[^0-9+]/g, "")}`}
              className="flex items-center gap-2.5 text-white/90 hover:text-[#ED985F] transition-all duration-300 group"
            >
              <div className="p-1.5 bg-[#ED985F]/20 rounded-lg group-hover:bg-[#ED985F]/30 transition-all duration-300">
                <Phone className="w-4 h-4 text-[#ED985F]" />
              </div>
              <span className="text-sm font-medium">{topbarPhone}</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${topbarEmail}`}
              className="flex items-center gap-2.5 text-white/90 hover:text-[#ED985F] transition-all duration-300 group"
            >
              <div className="p-1.5 bg-[#ED985F]/20 rounded-lg group-hover:bg-[#ED985F]/30 transition-all duration-300">
                <Mail className="w-4 h-4 text-[#ED985F]" />
              </div>
              <span className="text-sm font-medium">
                {topbarEmail}
              </span>
            </a>
          </div>

          {/* Right side - Buttons */}
          <div className="flex items-center gap-3">
            {/* Restaurant Button */}
            <button className="relative flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-[#FFD41D] border border-white bg-transparent transition-all duration-300 hover:bg-[#E5BA41] hover:text-[#980404] group overflow-hidden">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              Restaurant
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFD41D] group-hover:w-full transition-all duration-300"></span>
            </button>

            {/* Corporate Button */}
            <button className="relative flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-blue-400 border border-white bg-transparent transition-all duration-300 hover:bg-blue-400 hover:text-white group overflow-hidden">
              <Building2 className="w-3.5 h-3.5" />
              Corporate
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </button>

            {/* Ensis Button */}
            <button className="relative flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-emerald-400 border border-white bg-transparent transition-all duration-300 hover:bg-emerald-400 hover:text-white group overflow-hidden">
              <Sparkles className="w-3.5 h-3.5" />
              Ensis
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
            </button>
          </div>
        </div>

        {/* Tablet View (md to lg) */}
        <div className="hidden md:flex lg:hidden items-center justify-between py-2">
          {/* Contact Icons Only */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${topbarPhone.replace(/[^0-9+]/g, "")}`}
              className="flex items-center gap-2 text-white/90 hover:text-[#ED985F] transition-all duration-300 group"
            >
              <div className="p-1.5 bg-[#ED985F]/20 rounded-lg group-hover:bg-[#ED985F]/30 transition-all duration-300">
                <Phone className="w-4 h-4 text-[#ED985F]" />
              </div>
            </a>

            <a
              href={`mailto:${topbarEmail}`}
              className="flex items-center gap-2 text-white/90 hover:text-[#ED985F] transition-all duration-300 group"
            >
              <div className="p-1.5 bg-[#ED985F]/20 rounded-lg group-hover:bg-[#ED985F]/30 transition-all duration-300">
                <Mail className="w-4 h-4 text-[#ED985F]" />
              </div>
            </a>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button className="relative flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#FFD41D] border border-white bg-transparent transition-all duration-300 hover:bg-[#E5BA41] hover:text-[#980404] group overflow-hidden">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              Restaurant
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FFD41D] group-hover:w-full transition-all duration-300"></span>
            </button>

            <button className="relative flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-blue-400 border border-white bg-transparent transition-all duration-300 hover:bg-blue-400 hover:text-white group overflow-hidden">
              <Building2 className="w-3.5 h-3.5" />
              Corporate
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </button>

            <button className="relative flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-white bg-transparent transition-all duration-300 hover:bg-emerald-400 hover:text-white group overflow-hidden">
              <Sparkles className="w-3.5 h-3.5" />
              Ensis
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
            </button>
          </div>
        </div>

        {/* Mobile View - NO HAMBURGER MENU, BUTTONS INLINE */}
        <div className="md:hidden py-2">
          <div className="flex items-center justify-between">
            {/* Contact Icons */}
            <div className="flex items-center gap-3">
              <a
                href={`tel:${topbarPhone.replace(/[^0-9+]/g, "")}`}
                className="p-1.5 bg-[#ED985F]/20 rounded-lg hover:bg-[#ED985F]/30 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-[#ED985F]" />
              </a>

              <a
                href={`mailto:${topbarEmail}`}
                className="p-1.5 bg-[#ED985F]/20 rounded-lg hover:bg-[#ED985F]/30 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-[#ED985F]" />
              </a>
            </div>

            {/* Buttons in a row - INCREASED SIZE */}
            <div className="flex items-center gap-1.5">
              {/* Restaurant Button - Medium Size */}
              <button className="relative flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#FFD41D] border border-white bg-transparent transition-all duration-300 hover:bg-[#E5BA41] hover:text-[#980404] group overflow-hidden">
                <UtensilsCrossed className="w-3 h-3" />
                <span>Rstrnt</span>
              </button>

              {/* Corporate Button - Medium Size */}
              <button className="relative flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-blue-400 border border-white bg-transparent transition-all duration-300 hover:bg-blue-400 hover:text-white group overflow-hidden">
                <Building2 className="w-3 h-3" />
                <span>Corp</span>
              </button>

              {/* Ensis Button - Medium Size */}
              <button className="relative flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-emerald-400 border border-white bg-transparent transition-all duration-300 hover:bg-emerald-400 hover:text-white group overflow-hidden">
                <Sparkles className="w-3 h-3" />
                <span>Ensis</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Static bottom accent line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
    </div>
  );
};

export default Topbar;