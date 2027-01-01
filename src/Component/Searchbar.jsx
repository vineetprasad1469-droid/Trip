

import React, { useEffect, useState, useRef } from "react";

// DATE HELPERS

const toKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const formatDate = (value) => {
  if (!value) return "";

  return new Date(value + "T00:00:00").toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

const parseDate = (value) => {
  const text = value.trim();

  let parts;

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    parts = text.split("-").map(Number);
    const [year, month, day] = parts;

    const date = new Date(year, month - 1, day);

    return date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
      ? toKey(date)
      : null;
  }

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(text)) {
    parts = text.split("/").map(Number);
    const [day, month, year] = parts;

    const date = new Date(year, month - 1, day);

    return date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
      ? toKey(date)
      : null;
  }

  return null;
};

// MAIN COMPONENT

const SearchBar = () => {

  // POPULAR DESTINATIONS 
  const popularDestinations = [
    { name: "Near by me", icon: "🌸 " },
    { name: "Bali, Indonesia", icon: "🏝️" },
    { name: "Paris, France", icon: "🗼" },
    { name: "Dubai, UAE", icon: "🏙️" },
    { name: "Maldives", icon: "🌊" },
    { name: "Tokyo, Japan", icon: "🏯" },
    { name: "Switzerland", icon: "🏔️" },
    { name: "London, UK", icon: "🎡" },
    { name: "New York, USA", icon: "🌆" },
    { name: "Seoul, South Korea", icon: "🏙️" },
    { name: "Shanghai,China", icon: "⛩️" },
    { name: "Bangkok,Thailand", icon: "🏩" }
  ];

  // LOCATION

  const [location, setLocation] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loadingPlaces, setLoadingPlaces] = useState(false);

  // DATE

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [dateOpen, setDateOpen] = useState(false);

  // PEOPLE

  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);
  const [rooms, setRooms] = useState(0);

  // TRANSPORT

  const [transport, setTransport] = useState("");

  // DROPDOWNS

  const [activeDropdown, setActiveDropdown] = useState(null);
  const searchbarRef = useRef(null);

  // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchbarRef.current && !searchbarRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // CURRENT DATE

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayKey = toKey(today);

  // WATER RIPPLE EFFECT

  const handleRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--ripple-x",
      `${e.clientX - rect.left}px`
    );

    e.currentTarget.style.setProperty(
      "--ripple-y",
      `${e.clientY - rect.top}px`
    );
  };

  // WORLDWIDE LOCATION SUGGESTIONS

  useEffect(() => {
    if (location.trim().length < 2) {
      setSuggestions([]);
      setLoadingPlaces(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoadingPlaces(true);

      try {
        const response = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(
            location
          )}&limit=7`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("Location search failed");

        const data = await response.json();

        const results = data.features.map((item) => {
          const p = item.properties;

          return {
            name: p.name || p.street || p.city || "Unknown place",
            city: p.city || p.locality || "",
            state: p.state || "",
            country: p.country || "",
            coordinates: item.geometry.coordinates,
          };
        });

        setSuggestions(results);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingPlaces(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [location]);

  const choosePlace = (place) => {
    const displayName = [
      place.name,
      place.state,
      place.country,
    ].filter(Boolean).join(", ");

    setLocation(displayName);
    setSelectedPlace({
      ...place,
      displayName,
    });

    setSuggestions([]);
    setActiveDropdown(null);
  };

  // DATE SELECTION

  const chooseDate = (date) => {
    const key = toKey(date);

    if (key < todayKey) return;

    if (!startDate || endDate || key < startDate) {
      setStartDate(key);
      setStartInput(formatDate(key));
      setEndDate("");
      setEndInput("");
    } else {
      setEndDate(key);
      setEndInput(formatDate(key));
    }

    // IMPORTANT:
    // Do not close calendar automatically.
  };

  // MANUAL DATE INPUT

  const handleDateInput = (value, type) => {
    const parsed = parseDate(value);

    if (type === "start") {
      setStartInput(value);

      if (parsed && parsed >= todayKey) {
        setStartDate(parsed);

        if (endDate && endDate < parsed) {
          setEndDate("");
          setEndInput("");
        }
      }
    } else {
      setEndInput(value);

      if (
        parsed &&
        parsed >= todayKey &&
        (!startDate || parsed >= startDate)
      ) {
        setEndDate(parsed);
      }
    }
  };

  // MONTH NAVIGATION

  const changeMonth = (amount) => {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + amount,
        1
      )
    );
  };

  // CALENDAR

  const renderCalendar = (offset) => {
    const month = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth() + offset,
      1
    );

    const firstDay = new Date(
      month.getFullYear(),
      month.getMonth(),
      1
    ).getDay();

    const totalDays = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0
    ).getDate();

    const days = [
      ...Array(firstDay).fill(null),
      ...Array.from(
        { length: totalDays },
        (_, i) => new Date(
          month.getFullYear(),
          month.getMonth(),
          i + 1
        )
      ),
    ];

    return (
      <div className="flex-1 min-w-0">

        <h3 className="text-center font-semibold text-gray-800 mb-4">
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </h3>

        <div className="grid grid-cols-7 text-center mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
            (day) => (
              <span
                key={day}
                className="text-xs text-gray-400 py-2"
              >
                {day}
              </span>
            )
          )}
        </div>

        <div className="grid grid-cols-7 gap-y-1">

          {days.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} />;
            }

            const key = toKey(day);
            const disabled = key < todayKey;

            const selected =
              key === startDate || key === endDate;

            const inRange =
              startDate &&
              endDate &&
              key > startDate &&
              key < endDate;

            return (
              <button
                type="button"
                key={key}
                disabled={disabled}
                onPointerDown={handleRipple}
                onClick={() => chooseDate(day)}
                className={`
                  ripple-surface aspect-square rounded-full
                  text-sm transition-all duration-200
                  ${disabled
                    ? "text-gray-300 cursor-not-allowed"
                    : "cursor-pointer hover:bg-orange-100 hover:text-orange-600"}
                  ${selected
                    ? "bg-orange-500 text-white font-bold"
                    : ""}
                  ${inRange
                    ? "bg-orange-100 text-orange-700 rounded-none"
                    : ""}
                `}
              >
                {day.getDate()}
              </button>
            );
          })}

        </div>
      </div>
    );
  };

  // PEOPLE OPTIONS

  const peopleOptions = [
    {
      title: "Adults",
      description: "Age 13 or above",
      value: adults,
      update: setAdults,
    },
    {
      title: "Children",
      description: "Age 2–12",
      value: children,
      update: setChildren,
    },
    {
      title: "Infants",
      description: "Under 2 years",
      value: infants,
      update: setInfants,
    },
    {
      title: "Pets",
      description: "Travelling with pets",
      value: pets,
      update: setPets,
    },
    {
      title: "Rooms",
      description: "Number of rooms",
      value: rooms,
      update: setRooms,
    },
  ];

  // TRANSPORT OPTIONS

  const transportOptions = [
    { name: "Car", icon: "🚗", group: "Land" },
    { name: "Bus", icon: "🚌", group: "Land" },
    { name: "Train", icon: "🚆", group: "Land" },
    { name: "Bike", icon: "🏍️", group: "Land" },
    { name: "Flight", icon: "✈️", group: "Air" },
    { name: "Ferry", icon: "⛴️", group: "Water" },
    { name: "Boat", icon: "🚤", group: "Water" },
    { name: "Cruise", icon: "🛳️", group: "Water" },
    { name: "Water Taxi", icon: "🚤", group: "Water" },
  ];

  // SEARCH

  const handleSearch = (e) => {
    e.preventDefault();

    const searchDetails = {
      location: location.trim(),
      coordinates: selectedPlace?.coordinates || null,
      departureDate: startDate || null,
      returnDate: endDate || null,

      people: {
        adults,
        children,
        infants,
        pets,
        rooms,
      },

      transport,
    };

    console.log("TripAroundAtlas Search:", searchDetails);

    // Connect this object to your results page or API later.
  };

  // STYLES

  const fieldClass = `
    ripple-surface relative min-w-0
    rounded-xl px-3 py-3
    border border-transparent
    hover:border-[#C9A66B]/80
    hover:bg-white/10
    hover:shadow-lg
    transition-all duration-300
    cursor-pointer
  `;

  const headingClass = `
    font-semibold text-white mb-1
    flex items-center gap-2
  `;

  const descriptionClass = `
    text-white/80 text-sm truncate
  `;

  const dropdownClass = `
    absolute top-full left-1/2 -translate-x-1/2 mt-3 z-[100]
  w-[calc(100vw-2rem)] max-w-[350px]
  max-h-[70vh] overflow-y-auto
  bg-white text-gray-800
  rounded-2xl shadow-2xl
  border border-gray-100 p-4
  `;

  return (
    <div ref={searchbarRef} className="relative z-50 w-full min-w-0 px-0 py-2">

      <form
        id="trip-search-form"
        name="trip-search-form"
        onSubmit={handleSearch}
        className="
          mx-auto w-full max-w-6xl min-w-0
  grid grid-cols-1
  sm:grid-cols-2
  xl:grid-cols-[1.2fr_1.3fr_1fr_1.2fr_auto]
  items-stretch xl:items-center
  gap-2
  p-3 sm:p-4
  rounded-2xl
  border border-white/30
  shadow-xl
  bg-[#0A2233]/45 backdrop-blur-md
  transition-all duration-300
        "
      >

        {/* LOCATION */}

        <div
          className={`
    ${fieldClass}
    md:border-r md:border-r-white/40
    ${activeDropdown === "location" ? "z-200" : "z-0"}
  `}
          onPointerDown={handleRipple}
        >

          <h3 className={headingClass}>
            <i className="ri-map-pin-2-line text-lg text-[#E3C58F]" aria-hidden="true"></i> Location
          </h3>

          <input
            type="search"
            id="location"
            name="location"
            value={location}
            onFocus={() => setActiveDropdown("location")}
            onChange={(e) => {
              setLocation(e.target.value);
              setSelectedPlace(null);
            }}
            placeholder="Where are you going?"
            className="
              w-full bg-transparent outline-none
              text-white text-sm
              placeholder:text-white/70
              cursor-text
            "
          />


          {/* LOCATION SUGGESTIONS DROPDOWN - COMBINED */}

          {activeDropdown === "location" && (
            <div className={`${dropdownClass} overflow-hidden`}>

              <h3 className="text-sm font-bold text-gray-500 mb-3 px-3">
                EXPLORE DESTINATIONS
              </h3>

              <div className="suggestions-scroll max-h-80 overflow-y-auto px-3 pb-2 space-y-1">

                {location.trim().length === 0 ? (
                  <>
                    {/* Popular destinations - shown only when field is empty */}
                    <h4 className="text-xs uppercase font-semibold text-gray-400 mb-2 mt-1 tracking-wider">
                      Popular
                    </h4>
                    <ul className="space-y-1">

                      {popularDestinations.map((place, index) => (
                        <li key={place.name}>
                          <button
                            type="button"
                            onClick={() => {
                              setLocation(place.name);
                              setSelectedPlace(null);
                              setSuggestions([]);
                              setActiveDropdown(null);
                            }}
                            className="w-full flex items-center gap-3
                         p-3 rounded-xl text-left
                         hover:bg-orange-50
                         hover:text-orange-600
                         cursor-pointer"
                          >
                            <span className="text-xl">
                              {place.icon}
                            </span>

                            <span className="font-medium text-sm">
                              {place.name}
                            </span>
                          </button>
                        </li>
                      ))}

                    </ul>
                  </>
                ) : (
                  <>
                    {/* Geo map / typed suggestions - shown only when typing */}
                    {loadingPlaces && (
                      <p className="text-sm text-gray-400 p-2 text-center">
                        Finding destinations...
                      </p>
                    )}

                    {suggestions.length > 0 && (
                      <>
                        <h4 className="text-xs uppercase font-semibold text-gray-400 mb-2 mt-2 tracking-wider">
                          Search results
                        </h4>
                        <ul className="space-y-1">

                          {suggestions.map((place, index) => (
                            <button
                              key={`${place.name}-${index}`}
                              type="button"
                              onClick={() => choosePlace(place)}
                              className="
                                w-full flex items-center gap-3
                                p-3 rounded-xl text-left
                                hover:bg-orange-50
                                transition-all cursor-pointer
                              "
                            >
                              <span className="text-xl">📍</span>

                              <span>
                                <span className="block font-medium text-sm">
                                  {place.name}
                                </span>

                                <span className="block text-xs text-gray-400">
                                  {[place.state, place.country]
                                    .filter(Boolean)
                                    .join(", ")}
                                </span>
                              </span>
                            </button>
                          ))}

                        </ul>
                      </>
                    )}

                    {location.trim().length >= 2 && !suggestions.length && !loadingPlaces && (
                      <p className="text-sm text-gray-400 p-2 text-center">
                        No results found
                      </p>
                    )}

                    {location.trim().length >= 2 && (
                      <button
                        type="button"
                        onClick={() => setActiveDropdown(null)}
                        className="
                          w-full mt-2 p-3 text-sm
                          rounded-xl text-orange-600
                          bg-orange-50 hover:bg-orange-100
                          cursor-pointer
                        "
                      >
                        Use "{location}" as entered
                      </button>
                    )}
                  </>
                )}

                {selectedPlace && (
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${selectedPlace.coordinates[1]}&mlon=${selectedPlace.coordinates[0]}#map=12/${selectedPlace.coordinates[1]}/${selectedPlace.coordinates[0]}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm text-orange-600 mt-3 px-3"
                  >
                    View selected destination on map ↗
                  </a>
                )}

              </div>

            </div>
          )}
        </div>

        {/* DATE */}

        <div
          className={`
    ${fieldClass}
    md:border-r md:border-r-white/40
    ${activeDropdown === "date" ? "z-200" : "z-0"}
  `}
          onPointerDown={handleRipple}
        >

          <button
            type="button"
            onClick={() => {
              setActiveDropdown(
                activeDropdown === "date" ? null : "date"
              );
            }}
            className="w-full text-left cursor-pointer"
          >
            <h3 className={headingClass}>
              <i className="ri-calendar-2-line text-lg text-[#E3C58F]" aria-hidden="true"></i> Date
            </h3>

            <p className={descriptionClass}>
              {startDate
                ? `${formatDate(startDate)} ${endDate ? "– " + formatDate(endDate) : "– Return date?"
                }`
                : "Add your travel dates"}
            </p>
          </button>

          {activeDropdown === "date" && (
            <div className="
              absolute top-full left-1/2 -translate-x-1/2 mt-3
      z-9999
      w-[calc(100vw-2rem)] max-w-180
      max-h-[75vh] overflow-y-auto
      bg-white text-gray-800
      rounded-2xl shadow-2xl
      border border-gray-100
      p-4 sm:p-5
            ">

              {/* MANUAL DATE INPUT */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">

                <div>
                  <label className="text-xs font-semibold text-gray-500">
                    DEPARTURE DATE
                  </label>

                  <input
                    type="text"
                    id="departure-date"
                    name="departure-date"
                    placeholder="DD/MM/YYYY"
                    value={startInput}
                    onChange={(e) =>
                      handleDateInput(e.target.value, "start")
                    }
                    className="
                      w-full mt-2 border rounded-lg p-3
                      outline-none focus:border-orange-400
                    "
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500">
                    RETURN DATE
                  </label>

                  <input
                    type="text"
                    id="return-date"
                    name="return-date"
                    placeholder="DD/MM/YYYY"
                    value={endInput}
                    onChange={(e) =>
                      handleDateInput(e.target.value, "end")
                    }
                    className="
                      w-full mt-2 border rounded-lg p-3
                      outline-none focus:border-orange-400
                    "
                  />
                </div>

              </div>

              {/* CALENDAR NAVIGATION */}

              <div className="flex justify-between items-center mb-5">

                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="
                    w-9 h-9 rounded-full border
                    hover:bg-orange-50 cursor-pointer
                  "
                >
                  ‹
                </button>

                <span className="text-sm font-medium text-gray-500">
                  Choose your dates
                </span>

                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="
                    w-9 h-9 rounded-full border
                    hover:bg-orange-50 cursor-pointer
                  "
                >
                  ›
                </button>

              </div>

              {/* TWO MONTHS */}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {renderCalendar(0)}

                <div className="hidden lg:block">
                  {renderCalendar(1)}
                </div>
              </div>

              {/* DATE ACTIONS */}

              <div className="
                flex justify-between items-center
                mt-5 pt-4 border-t
              ">

                <button
                  type="button"
                  onClick={() => {
                    setStartDate("");
                    setEndDate("");
                    setStartInput("");
                    setEndInput("");
                  }}
                  className="
                    text-sm underline text-gray-500
                    cursor-pointer
                  "
                >
                  Clear dates
                </button>

                <button
                  type="button"
                  onClick={() => setActiveDropdown(null)}
                  className="
                    bg-orange-500 text-white
                    px-6 py-2 rounded-lg
                    hover:bg-orange-600
                    cursor-pointer transition-all
                  "
                >
                  Done
                </button>

              </div>

            </div>
          )}
        </div>

        {/* PEOPLE */}

        <div
          className={`${fieldClass}
  md:border-r md:border-r-white/40
  ${activeDropdown === "people" ? "z-200" : "z-0"}`}
          onPointerDown={handleRipple}
        >

          <button
            type="button"
            onClick={() => {
              setActiveDropdown(
                activeDropdown === "people" ? null : "people"
              );
            }}
            className="w-full text-left cursor-pointer"
          >
            <h3 className={headingClass}>
              <i className="ri-group-line text-lg text-[#E3C58F]" aria-hidden="true"></i> People
            </h3>

            <p className={descriptionClass}>
              {adults + children + infants} Guests · {pets} Pets · {rooms} Rooms
            </p>
          </button>

          {activeDropdown === "people" && (
            <div className={dropdownClass}>

              <h4 className="font-semibold mb-3">
                Travellers and rooms
              </h4>

              {peopleOptions.map((person) => (
                <div
                  key={person.title}
                  className="
                    flex justify-between items-center
                    py-3 border-b border-gray-100
                    last:border-0 gap-3
                  "
                >

                  <div>
                    <p className="text-sm font-medium">
                      {person.title}
                    </p>

                    <p className="text-xs text-gray-400">
                      {person.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">

                    <button
                      type="button"
                      disabled={person.value === 0}
                      onClick={() =>
                        person.update(Math.max(0, person.value - 1))
                      }
                      className="
                        w-8 h-8 rounded-full border
                        border-orange-400 text-orange-500
                        hover:bg-orange-50
                        disabled:opacity-30
                        cursor-pointer disabled:cursor-not-allowed
                      "
                    >
                      −
                    </button>

                    <span className="w-4 text-center text-sm">
                      {person.value}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        person.update(person.value + 1)
                      }
                      className="
                        w-8 h-8 rounded-full
                        bg-orange-500 text-white
                        hover:bg-orange-600
                        cursor-pointer
                      "
                    >
                      +
                    </button>

                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setActiveDropdown(null)}
                className="
                  w-full mt-4 bg-orange-500
                  text-white rounded-lg py-2
                  hover:bg-orange-600 cursor-pointer
                "
              >
                Done
              </button>

            </div>
          )}
        </div>

        {/* TRANSPORT */}

        <div
          className={`
    ${fieldClass}
    ${activeDropdown === "transport" ? "z-200" : "z-0"}
  `}
  onPointerDown={handleRipple}
        >

          <button
            type="button"
            onClick={() => {
              setActiveDropdown(
                activeDropdown === "transport" ? null : "transport"
              );
            }}
            className="w-full text-left cursor-pointer"
          >
            <h3 className={headingClass}>
              <i className="ri-car-line text-lg text-[#E3C58F]" aria-hidden="true"></i> Transport
            </h3>

            <p className={descriptionClass}>
              {transport || "Choose travel mode"}
            </p>
          </button>

          {activeDropdown === "transport" && (
            <div className={dropdownClass}>

              <h4 className="font-semibold mb-4">
                Select transport
              </h4>

              {["Land", "Air", "Water"].map((group) => (
                <div key={group} className="mb-4">

                  <p className="
                    text-xs uppercase font-semibold
                    text-gray-400 mb-2 tracking-wider
                  ">
                    {group} transport
                  </p>

                  <div className="grid grid-cols-2 gap-2">

                    {transportOptions
                      .filter((item) => item.group === group)
                      .map((item) => (
                        <button
                          type="button"
                          key={item.name}
                          onClick={() => {
                            setTransport(item.name);
                            setActiveDropdown(null);
                          }}
                          className={`
                            flex items-center gap-2
                            rounded-xl border p-3 text-sm
                            transition-all duration-200
                            hover:border-orange-400
                            hover:bg-orange-50 cursor-pointer
                            ${transport === item.name
                              ? "border-orange-500 bg-orange-50 text-orange-600"
                              : "border-gray-100"
                            }
                          `}
                        >
                          <span>{item.icon}</span>
                          {item.name}
                        </button>
                      ))}

                  </div>
                </div>
              ))}

            </div>
          )}
        </div>

        {/* TRANSPARENT SEARCH BUTTON */}

        {/* RESPONSIVE SEARCH BUTTON */}

        <div className="
  col-span-full xl:col-span-1
  flex justify-center xl:justify-end
">

          <button
            type="submit"
            onPointerDown={handleRipple}
            aria-label="Search trips"
            className="
      ripple-surface
      flex items-center justify-center gap-2
      w-full h-12
      sm:w-full
      xl:w-12 xl:h-12
      rounded-xl xl:rounded-full
      bg-[#C9A66B] text-[#0A2233]
      border border-[#C9A66B]
      hover:bg-[#DFBD83] hover:scale-105
      
      transition-all duration-300
      cursor-pointer
    "
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <circle cx="11" cy="11" r="7" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16 16 5 5"
              />
            </svg>

            <span className="xl:hidden font-semibold text-sm">
              Search Trips
            </span>

          </button>

        </div>

      </form>
    </div>
  );
};

export default SearchBar;
