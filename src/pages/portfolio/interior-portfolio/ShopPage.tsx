import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const ShopPage = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Shop in Shops items
          const shopGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Interiors" &&
              item.subCategory === "Shop in Shops"
          );

          const formattedItems = shopGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Shop in Shop Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching shop portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1920&q=80"
      mainTitle="Shop in Shop"
      highlightedTitle="Solutions"
      subtitle="Innovative retail-within-retail concepts that maximize brand presence and customer engagement"
      sectionTitle="Our Shop in Shop"
      sectionSubtitle="Concepts"
      portfolioTitle="SIS PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default ShopPage;