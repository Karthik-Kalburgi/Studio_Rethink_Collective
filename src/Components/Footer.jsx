import React from "react";
import { Link } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-deepGreen text-offWhite py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              Studio <span className="text-accentRed">Rethink</span> Collective
            </h3>
            <p className="text-warmBeige">Sustainable architecture for a better tomorrow.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-accentRed transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accentRed transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-accentRed transition-colors">Services</Link></li>
              <li><Link to="/projects" className="hover:text-accentRed transition-colors">Projects</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FiMapPin /> Hubli, India
              </div>
              <div className="flex items-center gap-2">
                <FiPhone /> +91 9876543210
              </div>
              <div className="flex items-center gap-2">
                <FiMail /> info@rethink.com
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accentRed transition-colors">Twitter</a>
              <a href="#" className="hover:text-accentRed transition-colors">Instagram</a>
              <a href="#" className="hover:text-accentRed transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="border-t border-mutedGreen pt-8">
          <p className="text-center text-warmBeige">
            © 2025 Studio Rethink Collective. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
