import React from 'react';
import { useNavigate } from "react-router-dom";
import PageTemplate from "../interior-portfolio/PageTemplate";

const EventsImages = () => {
  const navigate = useNavigate();

  const items = [
    {
      title: "Corporate Events",
      description: "Professional setups for corporate meetings, conferences, and business gatherings with premium amenities.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      href: "/events/corporate",
    },
    {
      title: "Wedding Celebrations",
      description: "Elegant event setups for wedding ceremonies, receptions, and bridal celebrations with romantic decor.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
      href: "/events/wedding",
    },
    {
      title: "Music Concerts",
      description: "Dynamic stage designs and audience setups for live music performances and concerts.",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
      href: "/events/concert",
    },
    {
      title: "Festival Grounds",
      description: "Large-scale event setups for cultural festivals, food fairs, and community celebrations.",
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
      href: "/events/festival",
    },
    {
      title: "Sports Events",
      description: "Specialized setups for sports competitions, tournaments, and athletic celebrations.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      href: "/events/sports",
    },
    {
      title: "Corporate Events",
      description: "Professional setups for corporate meetings, conferences, and business gatherings with premium amenities.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
      href: "/events/corporate",
    },
  ];

  return (
    <PageTemplate
      heroImage="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80"
      mainTitle="Event & Exhibition"
      highlightedTitle="Spaces"
      subtitle="Memorable event setups for every occasion"
      sectionTitle="Our"
      sectionSubtitle="Events"
      items={items}
      onReadMoreClick={(item) => navigate(item.href)}
    />
  );
};

export default EventsImages;