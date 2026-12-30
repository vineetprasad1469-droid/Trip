
import React from "react";
import AtlasPackage from "./AtlasPackage";
import packageData from "../assets/packagedata.js";

const PackageScrollRow = ({ packages, handleViewDetails }) => {
  return (
    <div className="package-scroll-track flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth py-2">
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          className="w-[82vw] max-w-xs shrink-0 snap-start"
        >
          <AtlasPackage
            {...pkg}
            onViewDetails={() => handleViewDetails(pkg)}
          />
        </div>
      ))}
    </div>
  );
};

const PackageSection = () => {

  const handleViewDetails = (pkg) => {
    console.log("Selected Package:", pkg);
  };

  // Divide packages into two rows
  const firstRow = packageData.filter((_, index) => index % 2 === 0);
  const secondRow = packageData.filter((_, index) => index % 2 !== 0);

  return (
    <section className="w-full px-4 sm:px-6 md:px-10 lg:px-16 py-10 md:py-12 bg-[#f5f1e9]">

      {/* Section Heading */}
      <div className="text-center mb-7 md:mb-10">

        <p className="text-xs sm:text-sm uppercase tracking-[3px] text-[#b58b55] font-semibold">
          Travel Your Way
        </p>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#252525] mt-3">
          Explore Our Travel Packages
        </h1>

        <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-2xl mx-auto">
          Whether you travel alone, with family, or with someone special,
          discover a package designed around your journey.
        </p>

      </div>

      {/* MOBILE: TWO HORIZONTAL SCROLLING ROWS */}
      <div className="md:hidden flex flex-col gap-5">

        <PackageScrollRow
          packages={firstRow}
          handleViewDetails={handleViewDetails}
        />

        <PackageScrollRow
          packages={secondRow}
          handleViewDetails={handleViewDetails}
        />

      </div>

      {/* TABLET AND DESKTOP: ORIGINAL GRID */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">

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
