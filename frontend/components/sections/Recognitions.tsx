"use client";

import Image from "next/image";

export default function Recognitions() {
  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 md:px-8 bg-white">
      <div className="container max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl [font-family:'Manrope',Helvetica] font-bold text-[#0A0A0A]">
            Recognitions
          </h2>
        </div>

        {/* Layered Panels Container */}
        <div className="relative flex items-center justify-center" style={{ minHeight: "600px", padding: "40px 0" }}>
          
          {/* Left Panel - Behind Center, Partially Visible */}
          <div 
            className="absolute z-0"
            style={{
              left: "5%",
              top: "50%",
              transform: "translateY(-50%)",
              width: "912px",
              height: "461px",
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/recognition2.png"
                alt="Recognition Left Panel"
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
          </div>

          {/* Right Panel - Behind Center, Partially Visible */}
          <div 
            className="absolute z-0 "
            style={{
              right: "5%",
              top: "50%",
              transform: "translateY(-50%)",
              width: "912px",
              height: "461px",
              
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/recognition3.png"
                alt="Recognition Right Panel"
                fill
                className=""
                sizes="400px"
              />
            </div>
          </div>

          {/* Center Panel - Main Award Graphic */}
          <div 
            className="relative z-10"
            style={{
              width: "945px",
              height: "532px",
            }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              {/* Spotlight effects from top corners */}
              <div 
                className="absolute top-0 left-0 w-full h-full pointer-events-none z-20"
                style={{
                  background: `
                    radial-gradient(ellipse at top left, rgba(255,255,255,0.5) 0%, transparent 50%),
                    radial-gradient(ellipse at top right, rgba(255,255,255,0.5) 0%, transparent 50%)
                  `,
                }}
              />
              
              <Image
                src="/images/recognition1.png"
                alt="Recognition Award"
                fill
                className="object-contain z-10"
                sizes="500px"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

