
import React, { useRef } from 'react';
import AtlasCard from './AtlasCard';
import { data } from '../assets/data';
import Container from './Container';

const SeeMoreCard = () => {
  return (
    <div className="
      w-full
      h-72
      rounded-2xl
      bg-[#faf7f2]
      shadow-[0_8px_24px_rgba(0,0,0,0.06)]
      flex items-center justify-center
      cursor-pointer
    ">
      <div className="text-center px-3">
        <p className="text-2xl font-bold text-black">
          See More
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Explore all destinations →
        </p>
      </div>
    </div>
  );
};

const ScrollRow = ({ items }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const track = scrollRef.current;

    if (!track) return;

    const firstCard = track.querySelector('[data-atlas-card]');

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;

    track.scrollBy({
      left: direction === 'right'
        ? cardWidth + gap
        : -(cardWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative w-full min-w-0 sm:px-12">

      {/* LEFT ARROW: DESKTOP AND TABLET */}
      <button
        onClick={() => scroll('left')}
        className="
          hidden sm:flex
          absolute left-0 top-1/2
          -translate-y-1/2 z-10
          w-10 h-10
          rounded-full
          bg-white/90
          shadow-[0_4px_16px_rgba(0,0,0,0.10)]
          text-black text-2xl
          items-center justify-center
          hover:bg-white
        "
        aria-label="Scroll left"
      >
        ‹
      </button>

      {/* SCROLL TRACK */}
      <div
        ref={scrollRef}
        className="
          atlas-scroll-track
          flex items-stretch
          gap-4
          w-full min-w-0
          overflow-x-auto overflow-y-hidden
          py-3
          snap-x snap-mandatory
          scroll-smooth
        "
      >
        {items.map((item) => (
          <div
            key={item.id}
            data-atlas-card
            className="shrink-0 snap-start basis-[85%] sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/4)]"
          >
            <AtlasCard
              image_src={item.image_src}
              image_alt={item.image_alt}
              continent={item.continent}
              place={item.place}
              country={item.country}
              starting_price={item.starting_price}
              badge={item.badge}
            />
          </div>
        ))}

        <div className="shrink-0 snap-start basis-[85%] sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3rem)/4)]">
          <SeeMoreCard />
        </div>
      </div>

      {/* RIGHT ARROW: DESKTOP AND TABLET */}
      <button
        onClick={() => scroll('right')}
        className="
          hidden sm:flex
          absolute right-0 top-1/2
          -translate-y-1/2 z-10
          w-10 h-10
          rounded-full
          bg-white/90
          shadow-[0_4px_16px_rgba(0,0,0,0.10)]
          text-black text-2xl
          items-center justify-center
          hover:bg-white
        "
        aria-label="Scroll right"
      >
        ›
      </button>

    </div>
  );
};

const AtlasSection = () => {

  const row1 = data.slice(0, 15);
  const row2 = data.slice(15, 30);
  const row3 = data.slice(30, 45);
  const row4 = data.slice(45, 60);

  return (
    <Container className="mt-5 py-5 relative z-0">

      {/* SECTION TITLE */}
      <div className="flex justify-center mb-5 px-2">
        <h2 className="
          text-2xl sm:text-3xl
          font-semibold
          text-center
        ">
          Explore the Atlas
        </h2>
      </div>

      {/* DESTINATION ROWS */}
      <div className="flex flex-col gap-6 sm:gap-8">

        <ScrollRow items={row1} />

        <ScrollRow items={row2} reverse="true" />

        <ScrollRow items={row3} />

        <ScrollRow items={row4} reverse="true" />

      </div>

    </Container>
  );
};

export default AtlasSection;
