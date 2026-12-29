import React, { useState, useRef } from 'react'
import Searchbar from "./Searchbar";
import watervideo from "../assets/waterbg.mp4";

const Navbar = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  const toggleVideo = () => {
    if (isPlaying) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  return (

    <div className="w-full h-screen overflow-visible text-white relative flex flex-col">

      {/* background */}
      <div className='absolute inset-0 overflow-hidden z-0'>
        <video ref={videoRef} loop muted className=" h-full w-full  object-center object-cover">
          <source src={watervideo} type="video/mp4" />
        </video>
      </div>

      {/* dark overlay */}
      <div className='absolute inset-0 bg-black/60 z-1'></div>

      {/* main content */}
      <div className='relative z-20 w-full h-full flex flex-col'>

        {/* navbar */}
        <nav className=" w-full max-w-7xl mx-auto z-20 flex items-center justify-between px-4 sm:px-6 py-4 sm:py-7 object-center  ">
          <ul>
            <li><h1 className="text-xl sm:text-2xl font-bold tracking-wide">Trip Around Atlas</h1></li>
          </ul>
          <ul className="flex flex-wrap items-center gap-4 sm:gap-12">
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Home</a></li>
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Booking</a></li>
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Servies</a></li>
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Newsletter</a></li>
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Experience</a></li>
            <li><a href='#' className='hover:text-cyan-200 focus:text-cyan-200 transition-colors'>Contacts</a></li>
          </ul> 
          {/* icon */}
          <ul className='flex items-center justify-between gap-6 text-white'>
            <li><button className=''>
              <svg fill='white' viewBox="0 0 640 640" width="24px">
                <path d="M64 160C64 142.3 78.3 128 96 128L480 128C497.7 128 512 142.3 512 160C512 177.7 497.7 192 480 192L96 192C78.3 192 64 177.7 64 160zM128 320C128 302.3 142.3 288 160 288L544 288C561.7 288 576 302.3 576 320C576 337.7 561.7 352 544 352L160 352C142.3 352 128 337.7 128 320zM512 480C512 497.7 497.7 512 480 512L96 512C78.3 512 64 497.7 64 480C64 462.3 78.3 448 96 448L480 448C497.7 448 512 462.3 512 480z"/>
              </svg>
            </button></li>
            <li>
              <button className=''>
                <svg fill='white' viewBox="0 0 640 640" width="24px">
                  <path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/>
                </svg>
              </button>
            </li>
          </ul>
        </nav>

        {/* hero content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-5 pb-8 sm:pb-20">
          <p className="text-cyan-200 text-sm md:text-base font-semibold uppercase tracking-[4px] mb-4">
            Explore The World
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold
                 tracking-tight drop-shadow-lg mb-5">
            Your Journey, Your Story.
          </h1>

          <p className="max-w-2xl text-white/90 text-base md:text-xl
                leading-relaxed mb-8">
            Discover breathtaking destinations, unforgettable experiences
            and adventures waiting for you.
          </p>

          <p className="max-w-2xl text-white/90 text-base md:text-xl
                leading-relaxed mb-8">
            Select Booking in the top menu to reserve, or search below to explore.
          </p>
          
        </div>
        
        {/* Searchbar */}
        <div className='w-full absolute bottom-10 flex justify-center px-5 mt-8 z-10'>
          <div className='w-full max-w-5xl'>
            <Searchbar />
          </div>
        </div>

        {/* play/pause button */}
        <button
          onClick={toggleVideo}
          className="absolute bottom-6 right-6 z-30 w-12 h-12 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? (
            <svg fill="none" stroke="white" strokeWidth="4" viewBox="0 0 24 24" width="24" height="24">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg fill="none" stroke="white" strokeWidth="5" viewBox="0 0 24 24" width="24" height="24">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}

export default Navbar
