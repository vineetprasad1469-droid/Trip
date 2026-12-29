import React, { useRef } from 'react'
import AtlasCard from './AtlasCard'
import { data } from '../assets/data'

const SeeMoreCard = () => {
  return (
    <div className='bg-[#faf7f2] w-full h-72 rounded-2xl shadow-md shadow-black/30 relative overflow-hidden flex items-center justify-center cursor-pointer hover:bg-[#f5f0e8] transition-colors'>
      <div className='text-center'>
        <p className='text-2xl font-bold text-black'>See More</p>
        <p className='text-sm text-gray-500 mt-2'>Explore all destinations →</p>
      </div>
    </div>
  )
}



const ScrollRow = ({ items, reverse = false }) => {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = scrollRef.current.clientWidth * 0.8

      scrollRef.current.scrollBy({
        left: (direction === 'right' ? 1 : -1) * amount * (reverse ? -1 : 1),
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className='relative group overflow-hidden'>

      <button
        onClick={() => scroll('left')}
        className='absolute left-0 top-1/2 -translate-y-1/2 z-10
        w-10 h-10 rounded-full bg-white/40  border-white/40 shadow-md text-black text-2xl 
        font-bold text-center flex items-center justify-center hover:bg-white/70 transition-all duration-300'
      >
        ‹
      </button>

      <div
        ref={scrollRef}
        className='flex gap-6 overflow-x-auto overflow-y-hidden scrollbar-hide py-2'
        dir={reverse ? 'rtl' : 'ltr'}
      >
        {items.map((item) => (
          <div
            key={item.id}
            dir="ltr"
            className='flex-none w-[calc(20%-19.2px)]'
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

        <div dir="ltr" className='flex-none w-[calc(20%-19.2px)]'>
          <SeeMoreCard />
        </div>
      </div>

      <button
        onClick={() => scroll('right')}
        className='absolute right-0 top-1/2 -translate-y-1/2 z-10
        w-10 h-10 rounded-full bg-white/40  border-white/40 shadow-md text-black text-2xl 
        font-bold text-center flex items-center justify-center hover:bg-white/70 transition-all duration-300'
      >
        ›
      </button>

    </div>
  )
}


const AtlasSection = () => {
  const row1 = data.slice(0, 15)
  const row2 = data.slice(15, 30)
  const row3 = data.slice(30, 45)
  const row4 = data.slice(45, 60)

  return (
    <div className='w-full px-4 md:px-10 lg:px-20 mt-5 py-5 relative z-0'>
      <div className='flex justify-center'>
        <p className='text-3xl font-semibold gap-2 mb-5'>Explore the Atlas</p>
      </div>

      <div className='space-y-8'>
        <ScrollRow items={row1} />
        <ScrollRow items={row2} reverse={true}/>
        <ScrollRow items={row3}/>
        <ScrollRow items={row4} reverse={true}/>
      </div>
    </div>
  )
}

export default AtlasSection