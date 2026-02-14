import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const AcrylicTableTops = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Acrylic Display items
          const acrylicGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Merchandising" &&
              item.subCategory === "Acrylic Display"
          );

          const formattedItems = acrylicGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Acrylic Display Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching acrylic portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Acrylic"
      highlightedTitle="Table Tops"
      subtitle="Durable, glossy and custom-crafted acrylic table top solutions"
      sectionTitle="Our"
      sectionSubtitle="Acrylic Range"
      portfolioTitle="ACRYLIC TABLE TOP COLLECTION"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default AcrylicTableTops;