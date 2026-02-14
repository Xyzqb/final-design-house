import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const Restaurant = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Restaurant Interior items
          const restaurantGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Interiors" &&
              item.subCategory === "Restaurant Interior"
          );

          const formattedItems = restaurantGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Restaurant Interior Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching restaurant portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80&auto=format&fit=crop"
      mainTitle="Restaurant"
      highlightedTitle="Interiors"
      subtitle="Creating memorable dining experiences through innovative restaurant design"
      sectionTitle="Restaurant Designs That"
      sectionSubtitle="Delight Customers"
      portfolioTitle="OUR PORTFOLIO"
      items={items}
      primaryColor="#8B4513"
      secondaryColor="#CD853F"
      showReadMore={true}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default Restaurant;