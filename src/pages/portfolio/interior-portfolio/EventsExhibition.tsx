import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";
import { api } from "../../../lib/api";

const EventsExhibition = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPortfolioItems = async () => {
            try {
                const response = await api.get("/api/portfolio-gallery/all");
                if (response.data.success) {
                    const allGalleries = response.data.data;

                    // Filter for Exhibitions & Events items
                    const eventGalleries = allGalleries.filter(
                        (item: any) => item.category === "Exhibitions & Events"
                    );

                    const formattedItems = eventGalleries.map((gallery: any) => ({
                        title: gallery.title,
                        description: gallery.description || gallery.highlightText || "Exhibition Project",
                        image: `${import.meta.env.VITE_API_URL}${gallery.mainImage}`,
                        href: `/gallery/${gallery.slug}`
                    }));

                    setItems(formattedItems);
                }
            } catch (error) {
                console.error("Error fetching events portfolio items:", error);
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
            heroImage="https://images.unsplash.com/photo-1540575467063-178a5093df99?auto=format&fit=crop&w=1920&q=80"
            mainTitle="Events"
            highlightedTitle="& Exhibitions"
            subtitle="Engaging exhibition stalls and event spaces that capture attention"
            sectionTitle="Our"
            sectionSubtitle="Events & Exhibitions"
            portfolioTitle="EVENTS PORTFOLIO"
            items={items}
            onReadMoreClick={handleReadMore}
        />
    );
};

export default EventsExhibition;
