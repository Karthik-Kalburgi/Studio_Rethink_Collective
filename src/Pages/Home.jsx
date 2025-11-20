// src/pages/Home.jsx

import React, { useEffect, useState } from "react";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Optional test: Uncomment to check ErrorBoundary
  // if (Math.random() < 0.02) throw new Error("Test Error: Failed to load Home!");

  const carouselData = [
    {
      id: 1,
      title: "Green Architecture",
      description: "Sustainable building design with renewable energy integration",
      image: "https://images.unsplash.com/photo-1761782791727-3994283faa88?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    },
    {
      id: 2,
      title: "Eco-Friendly Construction",
      description: "Building structures that minimize environmental impact",
      image: "https://images.unsplash.com/photo-1718030463382-896949a8d53a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    },
    {
      id: 3,
      title: "Sustainable Development",
      description: "Creating communities with balanced growth and nature conservation",
      image: "https://images.unsplash.com/photo-1721614464247-160a30e98a1d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    },
    {
      id: 4,
      title: "Urban Green Spaces",
      description: "Integrating nature into modern urban architecture",
      image: "https://images.unsplash.com/photo-1721742151481-20635abe363d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    },
    {
      id: 5,
      title: "Renewable Energy",
      description: "Buildings designed with solar and wind power solutions",
      image: "https://images.unsplash.com/photo-1722942434728-e5ceee07bfe4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1174",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [carouselData.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselData.length) % carouselData.length);
  };

  return (
    <div className="bg-white w-full">
      {/* Hero Section with Carousel */}
      <section className="w-full py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4 text-center">
            Welcome to Studio<span style={{ color: "#E63946" }}> Rethink</span>{" "}
            <span style={{ color: "#386641" }}>Collective</span>
          </h1>
          <p className="text-center text-gray-600 text-lg mb-12">
            Building a sustainable future through innovative architecture
          </p>

          {/* Carousel */}
          <div
            className="w-full rounded-lg shadow-2xl overflow-hidden"
            style={{ border: "4px solid #386641" }}
          >
            <div
              className="relative w-full h-96 md:h-96"
              style={{ backgroundColor: "#F5F1E8" }}
            >
              {/* Image Slides */}
              <div className="w-full h-full overflow-hidden relative">
                {carouselData.map((card, index) => (
                  <div
                    key={card.id}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/800x500?text=Sustainable+Architecture";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl z-20"
                style={{
                  backgroundColor: "rgba(255,255,255,0.8)",
                  color: "#386641",
                }}
              >
                ❮
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl z-20"
                style={{
                  backgroundColor: "rgba(255,255,255,0.8)",
                  color: "#386641",
                }}
              >
                ❯
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                {carouselData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: index === currentSlide ? "32px" : "12px",
                      height: "12px",
                      backgroundColor:
                        index === currentSlide
                          ? "#E63946"
                          : "rgba(255,255,255,0.6)",
                    }}
                  ></button>
                ))}
              </div>

              {/* Overlay Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-[#E63946]">
                  {carouselData[currentSlide].title}
                </h3>
                <p className="text-white text-sm md:text-base">
                  {carouselData[currentSlide].description}
                </p>
              </div>
            </div>
          </div>

          {/* Cards Below Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {carouselData.slice(0, 3).map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
                style={{ borderBottom: "4px solid #386641" }}
              >
                <div
                  className="w-full h-48 overflow-hidden"
                  style={{ backgroundColor: "#F5F1E8" }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=Sustainable+Dev";
                    }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#386641]">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {card.description}
                  </p>
                  <button
                    className="w-full text-white font-semibold py-2 rounded-lg"
                    style={{ backgroundColor: "#386641" }}
                  >
                    Learn More
                  </button>
                </div>
                <div>Hi</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
