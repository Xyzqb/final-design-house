import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const SofasImages = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Sofas items
          const sofaGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Furniture" &&
              item.subCategory === "Sofas"
          );

          const formattedItems = sofaGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Sofa Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching sofas portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Sofas"
      highlightedTitle="Collection"
      subtitle="Comfortable and elegant sofas that become the centerpiece of your living room"
      sectionTitle="Our"
      sectionSubtitle="Sofas"
      portfolioTitle="SOFA PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default SofasImages;