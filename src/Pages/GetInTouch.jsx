// src/pages/GetInTouch.jsx

import React from "react";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";

const GetInTouch = () => {
  return (
    <div className="bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Get in <span style={{ color: "#E63946" }}>Touch</span>
          </h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Have a project in mind or a question about sustainable architecture?  
            Share your ideas and we’ll get back to you with thoughtful solutions.
          </p>
        </div>

        {/* Main 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact Form */}
          <div
            className="rounded-2xl shadow-lg p-8"
            style={{ backgroundColor: "#F5F1E8", border: "1px solid #E6E1D5" }}
          >
            <h2
              className="text-2xl md:text-3xl font-bold mb-6"
              style={{ color: "#386641" }}
            >
              Send us a message
            </h2>

            <form className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your full name"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#386641] focus:border-[#386641]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#386641] focus:border-[#386641]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project, timeline, and goals..."
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#386641] focus:border-[#386641] resize-none"
                ></textarea>
              </div>

              {/* Submit (hook this to EmailJS later) */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-semibold text-white"
                style={{ backgroundColor: "#386641" }}
              >
                Send Message
              </button>
            </form>

            <p className="text-xs text-gray-600 mt-4">
              You can connect this form to EmailJS by adding your service ID,
              template ID, and public key in the submit handler.
            </p>
          </div>

          {/* Right: Contact Info */}
          <div>
            <div
              className="rounded-2xl shadow-lg p-8 mb-8"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #E6E1D5" }}
            >
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: "#386641" }}
              >
                Contact Information
              </h2>

              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <FiMapPin className="text-2xl" style={{ color: "#386641" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Location</h3>
                    <p className="text-gray-700 text-sm">
                      Dharwad, Karnataka, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <FiPhone className="text-2xl" style={{ color: "#386641" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Phone</h3>
                    <p className="text-gray-700 text-sm">+91 98765 43210</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <FiMail className="text-2xl" style={{ color: "#386641" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Email</h3>
                    <p className="text-gray-700 text-sm">studio@rethinkcollective.com</p>
                  </div>
                </div>

                {/* Response time & Hours */}
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <FiClock className="text-2xl" style={{ color: "#386641" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Hours & Response</h3>
                    <p className="text-gray-700 text-sm">
                      We respond within <span style={{ color: "#E63946" }}>3 hours</span> on working days.
                    </p>
                    <p className="text-gray-700 text-sm mt-1">
                      Mon – Fri: 9:00 AM – 6:00 PM  
                      <br />
                      Sat – Sun: By appointment only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map - Dharwad */}
            <div
              className="rounded-2xl shadow-lg overflow-hidden h-64 md:h-72"
              style={{ border: "1px solid #E6E1D5" }}
            >
              <iframe
                title="Dharwad Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3896.437640638203!2d75.003481!3d15.465067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d718f8f0352d%3A0x3bfe58a5b7a5c01b!2sDharwad%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
