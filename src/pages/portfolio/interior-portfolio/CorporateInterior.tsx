import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const CorporateInterior = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Corporate Interior items
          const corporateGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Interiors" &&
              item.subCategory === "Corporate Interior"
          );

          const formattedItems = corporateGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Corporate Interior Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching corporate portfolio items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioItems();
  }, []);

  const handleReadMore = (item: any) => {
    navigate(item.href);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <PageTemplate
      heroImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      mainTitle="Corporate Interior"
      highlightedTitle="Design"
      subtitle="Professional workspace solutions that enhance productivity and reflect your brand identity"
      sectionTitle="Our Corporate"
      sectionSubtitle="Projects"
      portfolioTitle="CORPORATE PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default CorporateInterior;