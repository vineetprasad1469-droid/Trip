import React, { useState } from 'react'

const AtlasCard = ({
  image_src,
  image_alt = "Travel destination",
  continent = "",
  place = "",
  country = "",
  starting_price = "",
  badge = ""

}) => {
  const [isFavorite, setIsFavorite] = useState(false)

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <div className='bg-[#faf7f2] w-full h-72 rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] relative overflow-hidden group transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.10)]'>

      {/* //image */}

      <div className="relative overflow-hidden">
        <img
          src={image_src}
          alt={image_alt}
          className="w-full h-48 object-cover rounded-t-2xl transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* black decorative overlay */}
        <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent transition duration-700 group-hover:scale-110 group-hover:from-black/85' />

        {/* continent label on top */}
        <div className='absolute top-3 left-4'>
          <span className='bg-white/90 text-black text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm'>
            {continent}
          </span>
        </div>

        {/* destination badge */}
        {badge?.trim() && (
          <div className="absolute top-12 left-4 z-10">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm ${badge.trim().toLowerCase() === "popular"
                  ? "bg-amber-100/90 text-amber-800"
                  : badge.trim().toLowerCase() === "trending"
                    ? "bg-green-100/90 text-green-800"
                    : badge.trim().toLowerCase() === "recommended"
                      ? "bg-blue-100/90 text-blue-800"
                      : "hidden"
                }`}
            >
              {badge.trim().charAt(0).toUpperCase() + badge.trim().slice(1).toLowerCase()}
            </span>
          </div>
        )}


        {/* black country label */}
        <div className='absolute bottom-3 left-4'>
          <p className='text-white text-2xl font-bold drop-shadow-lg'>{place}</p>
          <p className='text-white/90 text-xs tracking-wide drop-shadow'>{country}</p>
        </div>
      </div>

      {/* //fav heart button (transparent, turns red when favorited) */}

      <button
        onClick={toggleFavorite}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isFavorite
            ? 'bg-red-500 text-white'
            : 'bg-white/60 text-white backdrop-blur-sm hover:bg-white/80'
          }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {/* //place location , price (bottom) */}

      <div className='absolute bottom-3 left-4 right-4 flex items-end justify-between'>
        <div className='text-black min-w-0'>
          <p className='truncate text-sm font-semibold text-[#0A2233]'>Discover {country}</p>
        </div>

        <div className='text-left'>
          <p className='text-[10px] text-gray-500'>Starting From</p>
          <span className='block text-2xl font-bold text-black'>{starting_price}</span>
        </div>
      </div>

    </div>
  )
}

export default AtlasCard