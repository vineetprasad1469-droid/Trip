
import React, { useRef, useState } from "react";
import { motion } from "motion/react";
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

  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  const handleViewDetails = (pkg) => {
    setSelected(pkg);
    dialogRef.current?.showModal();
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
          <motion.div
            key={pkg.id}
            className="flex"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <AtlasPackage {...pkg} onViewDetails={() => handleViewDetails(pkg)} />
          </motion.div>
        ))}

      </div>

      <dialog ref={dialogRef} aria-labelledby="package-title" className="m-auto w-[90vw] max-w-md rounded-2xl p-6 text-[#252525] backdrop:bg-black/60">
        {selected && (
          <>
            <h2 id="package-title" className="text-2xl font-bold">{selected.title}</h2>
            <p className="mt-2 text-gray-600">{selected.description}</p>
            <p className="mt-3 text-sm">{selected.duration} · {selected.groupSize}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {selected.services?.map((item) => <li key={item}>✓ {item}</li>)}
            </ul>
            <p className="mt-4 text-xl font-bold">₹{Number(selected.price).toLocaleString("en-IN")} <span className="text-sm font-normal">{selected.priceLabel}</span></p>
            <form method="dialog" className="mt-5 flex justify-end gap-3">
              <button className="rounded-xl border px-4 py-2">Close</button>
              <a href="#contacts" onClick={() => dialogRef.current.close()} className="rounded-xl bg-[#0A2233] px-4 py-2 text-white">Contact us</a>
            </form>
          </>
        )}
      </dialog>
    </section>
  );
};

export default PackageSection;
