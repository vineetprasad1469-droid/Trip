
import React, { useState, useRef, useEffect } from "react";
import Logo from "./Logo";
import Searchbar from "./Searchbar";
import watervideo from "../assets/waterbg.mp4";

const Navbar = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef(null);

  // Replace "#" with each page path when the pages are ready
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Booking", href: "#" },
    { name: "Services", href: "#" },
    { name: "Newsletter", href: "#" },
    { name: "Experience", href: "#" },
    { name: "Contacts", href: "#" },
  ];

  const holdLink = (event) => {
    if (event.currentTarget.getAttribute("href") === "#") event.preventDefault();
  };

  const toggleVideo = async () => {
    if (!videoRef.current) return;

    try {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        if (videoRef.current.ended) {
          videoRef.current.currentTime = 0;
        }
        await videoRef.current.play();
      }

    } catch (error) {
      console.error("Video playback error:", error);
    }
  };

  // Close mobile menu with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <section
      id="home"
      className="
        hero-section isolate w-full
    min-h-svh
        flex flex-col

        text-white
      "
    >

      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          ref={videoRef}
          muted
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          playsInline
          onEnded={() => setIsPlaying(false)}
          preload="metadata"
          className="hero-zoom w-full h-full object-cover object-center"
        >
          <source src={watervideo} type="video/mp4" />
        </video>
      </div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#0A2233]/80 via-[#0A2233]/40 to-[#0A2233]/85" />

      {/* NAVBAR */}
      <nav className="
        enter relative z-40
        w-full max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8
        py-5 sm:py-6
        flex items-center justify-between
      ">

        {/* BRAND */}
        <a
          href="#home"
          className="
            flex items-center gap-2 min-w-0 font-display
            text-lg sm:text-xl lg:text-2xl
            font-bold tracking-wide
          "
        >
          <Logo className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
          <span className="whitespace-nowrap text-base min-[380px]:text-lg sm:text-2xl">Trip Around Atlas</span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <ul className="
          hidden lg:flex
          items-center
          gap-4 xl:gap-7
          text-sm xl:text-base
          font-medium
        ">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={holdLink}
                className="
                  whitespace-nowrap
                  nav-link hover:text-[#C9A66B]
                  transition-colors
                "
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE ICONS */}
        <div className="flex items-center gap-4 sm:gap-5">

          {/* MOBILE AND TABLET MENU */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              lg:hidden
              w-10 h-10
              flex items-center justify-center
              rounded-full
              hover:bg-white/10
              transition-colors
            "
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                width="27"
                height="27"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="27"
                height="27"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>

          {/* PROFILE ICON */}
          <button
            type="button"
            aria-label="Profile"
            className="
              w-10 h-10
              flex items-center justify-center
              rounded-full
              hover:bg-white/10
              transition-colors
            "
          >
            <svg
              viewBox="0 0 24 24"
              width="25"
              height="25"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21c0-4 3-7 7-7s7 3 7 7" />
            </svg>
          </button>

        </div>

        {/* MOBILE / TABLET DROPDOWN */}
        {menuOpen && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-black/30 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            <div className="
              absolute top-full
              left-4 right-4 sm:left-auto sm:right-6
              z-50
              lg:hidden
              rounded-2xl
              border border-white/20
              bg-[#102D35]/95
              backdrop-blur-xl
              shadow-2xl
              p-3
              animate-[dropdownIn_200ms_ease-out]
            ">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(event) => { holdLink(event); setMenuOpen(false); }}
                      className="
                        block
                        px-4 py-3
                        rounded-xl
                        text-sm sm:text-base
                        hover:bg-white/10
                        hover:text-[#E3C58F]
                        transition-colors
                      "
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

      </nav>

      {/* HERO CONTENT */}
      <div className="
        relative z-10
        flex-1
        w-full max-w-6xl mx-auto
        flex flex-col
        justify-center items-center
        text-center
        px-4 sm:px-6
        pt-10 sm:pt-12
        pb-5
      ">

        <p className="
          text-[#E3C58F]
          text-xs sm:text-sm md:text-base
          font-semibold uppercase
          tracking-[2px] sm:tracking-[4px]
          mb-4
        ">
          Explore The World
        </p>

        <h1 className="
          text-3xl sm:text-4xl md:text-6xl lg:text-7xl
          font-display font-semibold
          leading-tight
          tracking-tight
          drop-shadow-lg
          mb-5
          max-w-5xl
        ">
          {"Your Journey, Your Story.".split(" ").map((word, i) => (
            <span key={word} className="word" style={{ animationDelay: `${2.3 + i * 0.15}s` }}>
              {word}
            </span>
          ))}
        </h1>

        <p className="
          enter enter-late max-w-2xl
          text-sm sm:text-base md:text-xl
          leading-relaxed
          text-white/90
          mb-3
        ">
          Discover breathtaking destinations, unforgettable experiences
          and adventures waiting for you.
        </p>

        <div className="enter enter-late mt-5 flex flex-wrap justify-center gap-3">
          <a href="#services" className="cta rounded-full bg-[#C9A66B] px-7 py-3.5 font-semibold text-[#0A2233]">
            Explore Packages →
          </a>
          <a href="#booking" className="rounded-full border border-white/60 px-7 py-3.5 font-semibold hover:bg-white/15 transition-colors">
            Plan My Trip
          </a>
        </div>
        <ul className="enter enter-last mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs sm:text-sm text-white/85">
          <li>✓ Starting prices shown upfront</li>
          <li>✓ Inclusions listed on every package</li>
        </ul>

      </div>

      {/* SEARCH BAR */}
      <div id="booking" className="
        enter enter-last relative z-30
        w-full max-w-6xl
        mx-auto
        px-4 sm:px-6
        pb-10 sm:pb-12
      ">
        <Searchbar />
      </div>

      {/* VIDEO PLAY / PAUSE */}
      <button
        type="button"
        onClick={toggleVideo}
        className="
          absolute bottom-3 right-3 sm:bottom-5 sm:right-5
          z-30
          w-10 h-10 sm:w-12 sm:h-12
          rounded-full
          flex items-center justify-center
          text-white
          hover:bg-white/10
          transition-colors
        "
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        {isPlaying ? (
          <svg
            fill="none"
            stroke="white"
            strokeWidth="3"
            viewBox="0 0 24 24"
            width="22"
            height="22"
          >
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg
            fill="none"
            stroke="white"
            strokeWidth="3"
            viewBox="0 0 24 24"
            width="22"
            height="22"
          >
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
      </button>

    </section>
  );
};

export default Navbar;
