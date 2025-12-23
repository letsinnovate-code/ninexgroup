"use client";

import Image from "next/image";

export default function GlobalPresence() {
  return (
    <section className="relative w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-white via-[#ECF9FB] to-[#38BDF8]">
      <section className="relative px-4 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-brand-gradient opacity-30 blur-[200px] md:blur-[358px] rounded-full pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-[55px] font-manrope font-semibold leading-tight capitalize mb-6">
            We&apos;re Global To Privilege You
          </h1>
          <p className="text-lg md:text-[23px] font-lato text-black/80 leading-relaxed max-w-3xl mx-auto mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="relative max-w-5xl mx-auto mb-16">
            <Image
              src="https://api.builder.io/api/v1/image/assets/TEMP/209de3d5159681399edf8e593df30f10ea44e50c?width=2388"
              alt="Global Presence Map"
              width={2388}
              height={1200}
              className="w-full h-auto drop-shadow-2xl"
              unoptimized
            />
            <div className="absolute top-1/2 left-1/2 md:left-[65%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-2xl px-6 py-3 flex items-center gap-3">
              <span className="text-2xl">🇮🇳</span>
              <span className="font-poppins font-semibold text-xl md:text-[22px] text-black">India</span>
            </div>
          </div>
{/* 
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-[55px] font-manrope font-extrabold leading-tight mb-2">+10</div>
              <div className="text-lg md:text-2xl font-lato text-black/80">AWARDS</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-[55px] font-manrope font-extrabold leading-tight mb-2">+190</div>
              <div className="text-lg md:text-2xl font-lato text-black/80">CASE STUDIES</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-[55px] font-manrope font-extrabold leading-tight mb-2">+2,781</div>
              <div className="text-lg md:text-2xl font-lato text-black/80">CUSTOMERS</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-[55px] font-manrope font-extrabold leading-tight mb-2">4</div>
              <div className="text-lg md:text-2xl font-lato text-black/80">OFFICES</div>
            </div>
          </div> */}
        </div>
      </section>
    </section>
   
  )
}


