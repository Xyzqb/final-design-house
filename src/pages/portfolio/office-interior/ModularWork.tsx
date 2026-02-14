import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const ModularWork = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioItems = async () => {
      try {
        const response = await api.get("/api/portfolio-gallery/all");
        if (response.data.success) {
          const allGalleries = response.data.data;

          // Filter for Modular Work Station items
          const workStationGalleries = allGalleries.filter(
            (item: any) =>
              item.category === "Office Interior" &&
              item.subCategory === "Modular Work Station"
          );

          const formattedItems = workStationGalleries.map((gallery: any) => ({
            title: gallery.title,
            description: gallery.description || gallery.highlightText || "Modular Work Station Project",
            image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
            href: `/gallery/${gallery.slug}`
          }));

          setItems(formattedItems);
        }
      } catch (error) {
        console.error("Error fetching modular work station items:", error);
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
      heroImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Modular"
      highlightedTitle="Work Stations"
      subtitle="Ergonomic and efficient modular workstations for modern offices"
      sectionTitle="Our"
      sectionSubtitle="Work Stations"
      portfolioTitle="WORK STATION PORTFOLIO"
      items={items}
      onReadMoreClick={handleReadMore}
    />
  );
};

export default ModularWork;