// src/pages/Services.jsx

import React from "react";
import {
  FiHome,
  FiBox,
  FiAperture,   // ✅ use this instead of FiTree
  FiGrid,
  FiClipboard,
  FiLayout,
} from "react-icons/fi";

const services = [
  {
    id: 1,
    title: "Interior Design",
    icon: <FiHome className="text-3xl" />,
    description:
      "Thoughtfully crafted interiors that maximize natural light, airflow, and comfort while reducing energy demand.",
    points: [
      "Use of low-VOC, eco-friendly materials and finishes",
      "Daylight-focused layouts to reduce artificial lighting",
      "Passive ventilation strategies for healthier indoor air",
      "Furniture and fixtures selected for longevity and recyclability",
    ],
  },
  {
    id: 2,
    title: "Exterior Design",
    icon: <FiBox className="text-3xl" />,
    description:
      "Elevations and facades that respond to climate, orientation, and context for long-term performance.",
    points: [
      "Shading devices tailored to local sun path and seasons",
      "High-performance envelopes to minimize heat gain and loss",
      "Durable, locally sourced exterior materials",
      "Designs that integrate rain, wind, and sun intelligently",
    ],
  },
  {
    id: 3,
    title: "Landscape Architecture",
    icon: <FiAperture className="text-3xl" />,   // ✅ valid Feather icon
    description:
      "Outdoor spaces that restore ecology, manage water, and connect people back to nature.",
    points: [
      "Native and drought-tolerant planting palettes",
      "Rain gardens, bioswales, and permeable surfaces",
      "Shaded outdoor zones to reduce heat island effect",
      "Habitat-friendly design to support local biodiversity",
    ],
  },
  {
    id: 4,
    title: "3D Modelling",
    icon: <FiGrid className="text-3xl" />,
    description:
      "High-clarity 3D visualizations to test light, form, and materials before construction begins.",
    points: [
      "Sun-path and shadow studies for passive design",
      "Daylight simulations to optimize window placement",
      "Material options compared for carbon and performance",
      "Early clash detection to reduce on-site waste",
    ],
  },
  {
    id: 5,
    title: "Planning & Consultation",
    icon: <FiClipboard className="text-3xl" />,
    description:
      "Strategic guidance from concept to approvals with sustainability built into every decision.",
    points: [
      "Site analysis focused on climate and ecology",
      "Phased planning to minimize disruption and waste",
      "Advisory on green certifications and guidelines",
      "Integration of renewable energy and water strategies",
    ],
  },
  {
    id: 6,
    title: "Layout Planning",
    icon: <FiLayout className="text-3xl" />,
    description:
      "Smart space planning that balances function, flexibility, and environmental responsibility.",
    points: [
      "Compact layouts to reduce built-up area and resources",
      "Zoning for natural light and cross-ventilation",
      "Future-ready spaces that can adapt and be reused",
      "Circulation designed to connect people with greenery",
    ],
  },
];

const Services = () => {
  return (
    <div className="bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Intro Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span style={{ color: "#E63946" }}>Services</span> We Offer
          </h1>
          <p className="text-gray-700 text-lg">
            Every service is rooted in sustainable development—reducing energy,
            water, and material use while enhancing comfort and well-being.
          </p>
          <p className="text-gray-700 text-lg mt-2">
            From concept to completion, we align design decisions with climate
            responsiveness, resource efficiency, and long-term resilience.
          </p>
        </div>

        {/* Services Grid */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl shadow-lg h-full flex flex-col"
                style={{
                  backgroundColor: "#F5F1E8",
                  border: "1px solid #E6E1D5",
                }}
              >
                {/* Card Header */}
                <div className="p-6 flex items-center gap-4 border-b border-white/60">
                  <div
                    className="w-14 h-14 flex items-center justify-center rounded-full"
                    style={{ backgroundColor: "#FFFFFF", color: "#386641" }}
                  >
                    {service.icon}
                  </div>
                  <h3
                    className="text-xl font-bold"
                    style={{ color: "#386641" }}
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-gray-800 text-sm md:text-base mb-4">
                    {service.description}
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                    {service.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-5 pt-3 border-t border-white/70 flex items-center justify-between text-xs text-gray-600">
                  <span>Designed for a greener future</span>
                  <span
                    className="font-semibold"
                    style={{ color: "#386641" }}
                  >
                    Sustainable by intent
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
