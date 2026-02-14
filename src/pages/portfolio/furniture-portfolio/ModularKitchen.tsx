import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const ModularKitchen = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Kitchen items
          const kitchenGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Furniture" &&
              item.subCategory === "Kitchen"
          );

          const formattedItems = kitchenGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Kitchen Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching modular kitchen portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Modular"
      highlightedTitle="Kitchens"
      subtitle="Modern, efficient and beautifully designed modular kitchens"
      sectionTitle="Our"
      sectionSubtitle="Kitchens"
      portfolioTitle="KITCHEN PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default ModularKitchen;