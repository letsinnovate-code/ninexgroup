import Link from "next/link";
import Image from "next/image";

type Industry = { title: string; image: string | null; href?: string };

const industries: Industry[] = [
  { title: "Automotive", image: "/images/ninexfoldImages/automative2.png" },
  { title: "Farm Equipment", image:"/images/ninexfoldImages/port.png" },
  { title: "Financial Services", image: "/images/ninexfoldImages/port.png", href: "/ninexFold/analytics" },
  { title: "Technology Services", image: "/images/ninexfoldImages/port.png" },
  { title: "Hospitality", image: "/images/ninexfoldImages/port.png", href: "/ninexFold/hospitality" },
  { title: "Logistics", image: "/images/ninexfoldImages/port.png" },
  { title: "Real Estate", image:"/images/ninexfoldImages/port.png" },
  { title: "Renewable Energy", image: "/images/ninexfoldImages/port.png" },
  { title: "Other Emerging Businesses", image: "/images/ninexfoldImages/port.png" },
];

export default function WhatWeDoSection() {
  return (
    <section id="what" className="section-padding bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-black font-manrope text-[54.567px] font-semibold leading-[120%] capitalize">What We Do</h2>
          <p className="text-lg text-gray-600 mt-3 max-w-3xl mx-auto">
            We build brands, tech, operations, and systems that help companies scale with confidence.
          </p>
        </div>

        {/* Industry Cards Grid - 3x3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((industry, idx) => {
            const CardContent = (
              <div className="relative h-[180px] rounded-2xl overflow-hidden shadow-card group cursor-pointer">
                {/* Background with gradient overlay (exclude first card from vertical overlay) */}
                {industry.image ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundImage: `url('${industry.image}')` }}
                    />
                    {idx === 0 ? (
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
                          opacity: 0.7,
                        }}
                      />
                    )}
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
                )}
                
                {/* Content - positioned at bottom */}
                <div className="relative h-full flex flex-col justify-end p-6">
                  <div className="flex items-end justify-between gap-4">
                    <div className="relative inline-block">
                      <h3 
                        className="whitespace-nowrap capitalize"
                        style={{
                          color: "#FFF",
                          fontFamily: "Manrope, sans-serif",
                          fontSize: "15px",
                          fontStyle: "normal",
                          fontWeight: 600,
                          lineHeight: "207%",
                        }}
                      >
                        {industry.title}
                      </h3>
                      {/* Horizontal line below text content with 10px margin */}
                      <div className="mt-[10px]">
                        {idx === 0 ? (
                          <div
                            className="h-[4px] w-full"
                            style={{
                              background: "linear-gradient(90deg, #12D4FF 3.33%, #1959FA 95.41%)",
                            }}
                          />
                        ) : (
                          <div className="h-[2px] w-full bg-white/30" />
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center transition-opacity group-hover:opacity-80 flex-shrink-0">
                      {idx === 0 ? (
                        <Image 
                          src="/images/arrowwhatwedo2.svg" 
                          alt="Arrow" 
                          width={63}
                          height={27}
                          className="w-[63px] h-[27px]"
                        />
                      ) : (
                        <Image 
                          src="/images/arrowwhatwedo.svg" 
                          alt="Arrow" 
                          width={63}
                          height={27}
                          className="w-[63px] h-[27px]"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );

            return industry.href ? (
              <Link key={idx} href={industry.href}>
                {CardContent}
              </Link>
            ) : (
              <div key={idx}>{CardContent}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

