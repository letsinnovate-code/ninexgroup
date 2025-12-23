"use client";

import React, { useState } from "react";
import Image from "next/image";

const navigationItems = [
  { label: "Who We Are", isActive: true },
  { label: "What we do", isActive: false },
  { label: "Careers", isActive: false },
  { label: "Contact", isActive: false },
];

export default function Navigation() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleLinkClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <nav className="relative flex w-full items-center justify-between px-[135px] py-6 bg-white">
      <div className="w-[214px] h-6 flex items-center">
        <Image
          width={214}
          height={27}
          alt="NinexGroup Logo"
          src="https://c.animaapp.com/mja25s0wQvjgBd/img/frame-21-1.png"
          className="w-[214px] h-[27px]"
          unoptimized
        />
      </div>

      <div className="relative flex items-center gap-[29px]">
        {navigationItems.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <div
              key={index}
              className="relative"
            >
              <div
                onClick={() => handleLinkClick(index)}
                className={`cursor-pointer transition-all duration-300 ${
                  isActive
                    ? "bg-[linear-gradient(127deg,rgb(18,212,255)_0%,rgb(25,89,250)_100%)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] bg-clip-text [font-family:'Be_Vietnam_Pro',Helvetica] font-medium text-base tracking-[0] leading-[normal]"
                    : "[font-family:'Be_Vietnam_Pro',Helvetica] font-normal text-[#4d4d4d] text-base tracking-[0] leading-[normal] hover:text-[#666666]"
                }`}
              >
                {item.label}
              </div>
              {/* Horizontal line below active navigation link - matches text width exactly, sticks to bottom of nav */}
              {isActive && (
                <div
                  className="absolute bottom-[-36.5px] left-0 h-[3px] w-full transition-all duration-300"
                  style={{
                    background: "linear-gradient(92deg, #12D4FF 22.22%, #1959FA 88.58%)",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      <button className="bg-[linear-gradient(33deg,rgb(18,212,255)_0%,rgb(25,89,250)_100%)] text-white px-6 py-2.5 rounded-md font-poppins text-base font-medium hover:opacity-90 transition">
          Get a quote
        </button>
    </nav>
  );
}


