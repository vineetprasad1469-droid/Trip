
import React from "react";
import AtlasPackage from "./AtlasPackage";
import packageData from "../assets/packagedata.js";

const PackageSection = () => {

  const handleViewDetails = (pkg) => {
    console.log("Selected Package:", pkg);
  };

  return (
    <section className="w-full px-5 md:px-10 lg:px-16 py-12 bg-[#f5f1e9]">

      {/* Section Heading */}
      <div className="text-center mb-10">

        <p className="text-sm uppercase tracking-[3px] text-[#b58b55] font-semibold">
          Travel Your Way
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#252525] mt-3">
          Explore Our Travel Packages
        </h1>

        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Whether you travel alone, with family, or with someone special,
          discover a package designed around your journey.
        </p>

      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {packageData.map((pkg) => (
          <AtlasPackage
            key={pkg.id}
            {...pkg}
            onViewDetails={() => handleViewDetails(pkg)}
          />
        ))}

      </div>

    </section>
  );
};

export default PackageSection;
