// src/pages/About.jsx

import React from "react";

const About = () => {
  return (
    <div className="bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading + Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span style={{ color: "#E63946" }}>Studio Rethink</span>{" "}
            <span style={{ color: "#386641" }}>Collective</span>
          </h1>
          <p className="text-gray-700 text-lg">
            Studio Rethink Collective is dedicated to sustainable architecture that
            minimizes environmental impact while enhancing human well-being.  
          </p>
          <p className="text-gray-700 text-lg mt-2">
            Every project is crafted to optimize energy, materials, and space so
            communities can thrive responsibly for generations.
          </p>
        </div>

        {/* Feature Cards */}
        <section className="mb-16">
          <h2
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
            style={{ color: "#386641" }}
          >
            What Defines Our Practice
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Precision Design */}
            <div
              className="rounded-xl shadow-md p-6 h-full flex flex-col"
              style={{ backgroundColor: "#F5F1E8", borderBottom: "4px solid #386641" }}
            >
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "#386641" }}
              >
                Precision Design
              </h3>
              <p className="text-gray-700 text-sm flex-1">
                Every line, material, and detail is carefully considered to
                deliver efficient, durable, and elegant spaces.
              </p>
            </div>

            {/* Client Centered */}
            <div
              className="rounded-xl shadow-md p-6 h-full flex flex-col"
              style={{ backgroundColor: "#FFFFFF", borderBottom: "4px solid #E6E1D5" }}
            >
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "#386641" }}
              >
                Client Centered
              </h3>
              <p className="text-gray-700 text-sm flex-1">
                We listen deeply, co-creating spaces that reflect each client’s
                values, culture, and long-term vision.
              </p>
            </div>

            {/* Award Winning */}
            <div
              className="rounded-xl shadow-md p-6 h-full flex flex-col"
              style={{ backgroundColor: "#F5F1E8", borderBottom: "4px solid #E63946" }}
            >
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "#386641" }}
              >
                Award Winning
              </h3>
              <p className="text-gray-700 text-sm flex-1">
                Recognized for design excellence in sustainable architecture,
                our work balances aesthetics, performance, and context.
              </p>
            </div>

            {/* Innovative Solutions */}
            <div
              className="rounded-xl shadow-md p-6 h-full flex flex-col"
              style={{ backgroundColor: "#FFFFFF", borderBottom: "4px solid #386641" }}
            >
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "#386641" }}
              >
                Innovative Solutions
              </h3>
              <p className="text-gray-700 text-sm flex-1">
                From passive design strategies to renewable systems, we leverage
                innovation to reduce resource use and improve comfort.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="mt-4">
          <h2
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
            style={{ color: "#386641" }}
          >
            Our Mission & Vision
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission Card - left, solid background */}
            <div
              className="rounded-2xl shadow-lg p-8 flex flex-col justify-between"
              style={{ backgroundColor: "#386641", color: "#FFFFFF" }}
            >
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-sm md:text-base mb-4">
                  Our mission is to design buildings and public spaces that are
                  beautiful, efficient, and environmentally responsible.  
                </p>
                <p className="text-sm md:text-base">
                  By integrating climate-responsive design, local materials, and
                  smart technologies, we aim to reduce carbon footprints while
                  improving everyday life.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/30 text-xs uppercase tracking-wide">
                Purpose Driven • Climate Conscious • Human Centered
              </div>
            </div>

            {/* Vision Card - right, outlined style */}
            <div
              className="rounded-2xl shadow-lg p-8 flex flex-col justify-between bg-white"
              style={{ border: "2px solid #386641" }}
            >
              <div>
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ color: "#386641" }}
                >
                  Our Vision
                </h3>
                <p className="text-sm md:text-base text-gray-700 mb-4">
                  Our vision is a future where every building is a positive force
                  for people and the planet—net-zero, resilient, and inclusive.  
                </p>
                <p className="text-sm md:text-base text-gray-700">
                  We aspire to lead in sustainable design, shaping cities and
                  communities that regenerate ecosystems and uplift local
                  livelihoods.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200 text-xs uppercase tracking-wide text-gray-600">
                Regenerative Cities • Resilient Communities • Lasting Impact
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
