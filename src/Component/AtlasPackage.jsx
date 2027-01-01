
import React from "react";

const AtlasPackage = ({
  image_src,
  image_alt = "Travel package",
  badge = "",
  title = "",
  description = "",
  duration = "",
  groupSize = "",
  price = "",
  priceLabel = "per person",
  services = [],
  buttonText = "View Details",
  onViewDetails,
}) => {
  return (
    <div className="bg-[#faf7f2] w-full flex flex-col rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.06)] group hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)] transition-all duration-300">

      {/* Package Image */}
      <div className="relative h-44 sm:h-52 overflow-hidden">

        <img
          src={image_src}
          alt={image_alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 gradient bg-linear-to-t from-black/60 via-transparent to-transparent" />

        {/* Category Badge */}
        {badge && (
          <span className="absolute top-4 left-4 bg-white/90 text-black text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>

      {/* Package Content */}
      <div className="p-4 sm:p-5 flex flex-1 flex-col">

        {/* Title and Description */}
        <h2 className="text-lg sm:text-xl font-bold text-[#252525]">
          {title}
        </h2>

        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          {description}
        </p>

        {/* Duration and Group Size */}
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-700">

          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <span>👥</span>
            <span>{groupSize}</span>
          </div>

        </div>

        {/* Included Services */}
        <div className="mt-5">
          <h3 className="text-sm font-bold text-[#252525] mb-3">
            What's Included
          </h3>

          <ul className="space-y-2">
            {services.map((service, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="text-green-600 font-bold">✓</span>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Price and Button */}
        <div className="border-t border-gray-200 mt-auto pt-4 flex items-center justify-between gap-3">

          <div>
            <p className="text-xs text-gray-500">Starting from</p>

            <p className="text-2xl font-bold text-[#252525]">
              ₹{Number(price).toLocaleString("en-IN")}
            </p>

            <p className="text-xs text-gray-500">
              {priceLabel}
            </p>
          </div>

          <button
            onClick={onViewDetails}
            className="cta bg-[#0A2233] text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#b58b55] transition-colors duration-300"
          >
            {buttonText}
          </button>

        </div>

      </div>
    </div>
  );
};

export default AtlasPackage;
