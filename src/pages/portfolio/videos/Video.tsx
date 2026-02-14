import React from "react";
import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";

const videos = [
  {
    title: "World Of Sleep | HGH Expo 2022",
    videoId: "MqJ1g7kOa1Y",
  },
  {
    title: "Supreme Furniture | HGH Expo 2022",
    videoId: "PqAZ8KzfhV8",
  },
  {
    title: "Florida | HGH Expo 2022",
    videoId: "0e5v7t9-2UY",
  },
  {
    title: "Let's Create a Perfect Interior",
    videoId: "mUe_mbHdKSw",
  },
  {
    title: "World Class Commercial Interior",
    videoId: "VYOjWnS4cMY",
  },
  {
    title: "Sleepwell Showroom Interior",
    videoId: "Q8M9SG0qB2E",
  },
];

const Video = () => {
  return (
    <div className="bg-white min-h-screen">
      <Topbar />
      <Navbar />

      {/* HERO */}
      <section className="relative h-[45vh] min-h-[350px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url('https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif">
              Video <span className="text-[#DE802B]">Portfolio</span>
            </h1>
            <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
              Watch our exhibitions, interiors & retail projects in action
            </p>
          </div>
        </div>
      </section>

      {/* VIDEOS GRID */}
      <section className="py-14 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div key={index} className="bg-black">
                {/* YouTube Embed */}
                <div className="relative pt-[56.25%]">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                  />
                </div>

                {/* Title Bar */}
                <div className="bg-black px-3 py-2">
                  <p className="text-white text-sm truncate">
                    {video.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Video;