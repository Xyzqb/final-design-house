import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const RetailMerchandising = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Retail Display Merchandising items
          const merchandisingGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Merchandising" &&
              item.subCategory === "Retail Display Merchandising"
          );

          const formattedItems = merchandisingGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Retail Merchandising Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching merchandising portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1604014237744-2b04d5a7f8f0?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Retail Merchandising"
      highlightedTitle="Solutions"
      subtitle="Innovative merchandising designs that boost retail performance"
      sectionTitle="Our"
      sectionSubtitle="Merchandising"
      portfolioTitle="MERCHANDISING PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default RetailMerchandising;