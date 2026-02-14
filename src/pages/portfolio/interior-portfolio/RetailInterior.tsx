import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

interface PortfolioItem {
  title: string;
  description: string;
  image: string;
  href: string;
}

const RetailInterior = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Retail Interior items
          const retailGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Interiors" &&
              (item.subCategory === "Retail Interior" || item.subCategory === "Retail") // Handle gentle mismatch
          );

          const formattedItems = retailGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Retail Interior Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}` // Dynamic route we need to handle later or now
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
      mainTitle="Retail Interior"
      highlightedTitle="Images"
      subtitle="Creating innovative retail spaces with cutting-edge design solutions."
      sectionTitle="Our Retail"
      sectionSubtitle="Solutions"
      portfolioTitle="RETAIL PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default RetailInterior;