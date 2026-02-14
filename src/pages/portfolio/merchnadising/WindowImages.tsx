import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const WindowImages = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Window Display items
          const windowGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Merchandising" &&
              item.subCategory === "Window Display"
          );

          const formattedItems = windowGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Window Display Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching window display portfolio items:", error);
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
      heroImage="https://images.unsplash.com/photo-1567003990674-4c2299c68846?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Window"
      highlightedTitle="Displays"
      subtitle="Striking window displays that tell your brand story"
      sectionTitle="Our"
      sectionSubtitle="Window Displays"
      portfolioTitle="WINDOW DISPLAY PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default WindowImages;