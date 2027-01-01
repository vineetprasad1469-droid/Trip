
import React, { useState } from "react";

const HomeFooter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing to Trip Around Atlas!");
    setEmail("");
  };

  return (
    <footer className="bg-[#171c22] text-white">

      {/* Newsletter Section */}
      <div id="newsletter" className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            <div className="text-center lg:text-left">
              <p className="text-[#c9a66b] uppercase tracking-[3px] text-xs font-semibold">
                Stay Inspired
              </p>

              <h2 className="text-2xl md:text-3xl font-bold mt-3">
                Your Next Adventure Starts Here.
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                Subscribe for travel inspiration, exclusive offers and destination stories.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row w-full lg:w-auto gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full sm:w-72 px-5 py-3 rounded-lg bg-white/10 border border-white/15 text-white placeholder:text-gray-400 outline-none focus:border-[#c9a66b]"
              />

              <button
                type="submit"
                className="bg-[#c9a66b] text-[#171c22] font-semibold px-6 py-3 rounded-lg hover:bg-[#dfbd83] transition duration-300"
              >
                Subscribe
              </button>
            </form>

          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <h2 className="text-2xl font-bold tracking-wide">
              TRIP AROUND <span className="text-[#c9a66b]">ATLAS</span>
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-sm">
              Discover the world, embrace new experiences and create
              unforgettable memories. From hidden escapes to iconic
              destinations, let every journey tell a beautiful story.
            </p>

            <p className="text-[#c9a66b] italic text-sm mt-5">
              "The world is waiting. Let's explore it."
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mt-7">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#c9a66b] hover:text-[#171c22] transition"
              >
                <i className="ri-instagram-line text-lg"></i>
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#c9a66b] hover:text-[#171c22] transition"
              >
                <i className="ri-facebook-fill text-lg"></i>
              </a>

              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#c9a66b] hover:text-[#171c22] transition"
              >
                <i className="ri-pinterest-line text-lg"></i>
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#c9a66b] hover:text-[#171c22] transition"
              >
                <i className="ri-youtube-line text-lg"></i>
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="/" className="hover:text-[#c9a66b] transition">Home</a></li>
              <li><a href="/about" className="hover:text-[#c9a66b] transition">About Us</a></li>
              <li><a href="/destinations" className="hover:text-[#c9a66b] transition">Destinations</a></li>
              <li><a href="/packages" className="hover:text-[#c9a66b] transition">Travel Packages</a></li>
              <li><a href="/contact" className="hover:text-[#c9a66b] transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="/destinations" className="hover:text-[#c9a66b] transition">Popular Destinations</a></li>
              <li><a href="/packages" className="hover:text-[#c9a66b] transition">Family Trips</a></li>
              <li><a href="/packages" className="hover:text-[#c9a66b] transition">Honeymoon Trips</a></li>
              <li><a href="/packages" className="hover:text-[#c9a66b] transition">Adventure Travel</a></li>
              <li><a href="/packages" className="hover:text-[#c9a66b] transition">Luxury Escapes</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-6">
              Contact Us
            </h3>

            <ul className="space-y-5 text-sm text-gray-400">

              <li className="flex items-start gap-3">
                <i className="ri-mail-line text-[#c9a66b] text-lg"></i>
                <a
                  href="mailto:hello@triparoundatlas.com"
                  className="hover:text-[#c9a66b] transition"
                >
                  hello@triparoundatlas.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <i className="ri-phone-line text-[#c9a66b] text-lg"></i>
                <a
                  href="tel:+910000000000"
                  className="hover:text-[#c9a66b] transition"
                >
                  +91 00000 00000
                </a>
              </li>

              <li className="flex items-start gap-3">
                <i className="ri-map-pin-line text-[#c9a66b] text-lg"></i>
                <span>
                  India
                </span>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} Trip Around Atlas. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-500">
            <a href="/privacy-policy" className="hover:text-[#c9a66b] transition">
              Privacy Policy
            </a>

            <a href="/terms-and-conditions" className="hover:text-[#c9a66b] transition">
              Terms & Conditions
            </a>

            <a href="/refund-policy" className="hover:text-[#c9a66b] transition">
              Refund Policy
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default HomeFooter;
