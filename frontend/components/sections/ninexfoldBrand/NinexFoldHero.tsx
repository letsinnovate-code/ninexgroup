"use client";
import React from "react";
import Image from "next/image";
const imgRectangle21 = "https://www.figma.com/api/mcp/asset/a071c02c-e557-4b9c-bff4-8ea47778bd55";
const img30661 = "https://www.figma.com/api/mcp/asset/285065b4-5cd9-4783-bba7-8c1577151571";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const serviceCards = [
  {
    title: "Artificial Intelligence Solutions",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-27.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Web & Mobile App Development",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-23.png",
    buttonVariant: "gradient" as const,
  },
  {
    title: "Full-stack Software Development",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-24.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Cyber Security & Risk Management",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-25.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Advanced Data & Analytics Integration",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-26.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Cloud Infrastructure Setup & Devops",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-26-1.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Iot Solutions",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-26-2.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Blockchain & Smart Contract Systems",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-26-3.png",
    buttonVariant: "outline" as const,
  },
];
const whyChooseUsCards = [
  {
    title: "Engineering + Automation + Performance Under One Roof",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5.png",
  },
  {
    title: "End-to-end Development & Long-term Support",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-2.png",
  },
  {
    title: "Secure, Future-ready & Scalable Tech",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-1.png",
  },
  {
    title: "Tailored To Business Goals, Not Generic Templates",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-3.png",
  },
];

export default function NinexFoldHero() {
  return (
    // <section className="relative text-white overflow-hidden" style={{ height: "748px" }}>
    //   {/* Background with gradient and image */}
    //   <div className="absolute inset-0">
    //     <div
    //       className="absolute inset-0"
    //       style={{
    //         background: "linear-gradient(-59.54562666736092deg, #000C2B 40.387%, #002991 93.078%), url('/images/brand.png') lightgray 50% / cover no-repeat",
    //         backgroundBlendMode: "color, normal",
    //       }}
    //     />
    //     {/* Mask overlay with opacity */}
    //     <div 
    //       className="absolute inset-0 opacity-30"
    //       style={{ 
    //         maskImage: "url('/images/brand.png')",
    //         WebkitMaskImage: "url('/images/brand.png')",
    //       }} 
    //     />
    //   </div>

    //   {/* Content */}
    //   <div className="relative z-10 w-full h-full flex items-center justify-center">
    //     <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-[135px]">
    //       <div className="flex flex-col items-center justify-center text-center space-y-6">
    //         {/* NINEXFOLD Logo/Text - centered */}
    //         <div 
    //           className="w-full max-w-[580px]"
    //         >
    //           <div 
    //             className="text-white font-bold text-center"
    //             style={{
    //               fontSize: "clamp(48px, 8vw, 85.486px)",
    //               lineHeight: "1",
    //               letterSpacing: "0",
    //             }}
    //           >
    //             <span className="text-white">NINE</span>
    //             <span className="text-[#F97316]">X</span>
    //             <span className="text-white">FOLD</span>
    //           </div>
    //         </div>
    //         <p 
    //           className="text-white font-normal text-center w-full max-w-[471px]"
    //           style={{
    //             fontSize: "clamp(18px, 2.5vw, 24.223px)",
    //             lineHeight: "clamp(28px, 4vw, 40.371px)",
    //             fontFamily: "'Be_Vietnam_Pro-Regular', Helvetica",
    //           }}
    //         >
    //           Brand & Marketing Powered by Strategy
    //         </p>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <>
    <section className="relative w-full h-[748px] overflow-hidden">
        {/* Background Image with Gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={imgRectangle21}
            alt=""
            fill
            className="object-cover object-center"
            unoptimized
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(-59.54562666736092deg, rgba(0, 12, 43, 1) 40.387%, rgba(0, 41, 145, 1) 93.078%)",
            }}
          />
        </div>

        {/* Mask Group - Positioned exactly as in Figma */}
        <div className="absolute h-[748px] left-[calc(8.33%+88px)] top-0 w-[981.074px] pointer-events-none">
          <div className="absolute h-[835px] left-[-344px] opacity-30 top-[-63px] w-[1486px]">
            <div
              className="absolute inset-0"
              style={{
                maskImage: `url('${img30661}')`,
                WebkitMaskImage: `url('${img30661}')`,
                maskSize: "981.072px 748.014px",
                maskPosition: "344.014px 63.003px",
                maskRepeat: "no-repeat",
              }}
            >
              <Image
                src={imgRectangle21}
                alt=""
                fill
                className="object-cover object-center"
                unoptimized
              />
              <div className="absolute inset-0 bg-black mix-blend-color" />
            </div>
          </div>
        </div>

        {/* Nine Connect Logo - Exact positioning from Figma */}
        <div className="absolute h-[150.62px] left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 w-[747px] z-10">
          
          <div className="absolute h-[100.861px] left-[10.95px]  w-[746.81px]">
            <Image
              src={"/images/ninexfoldlogo.png"}
              alt="NineXFold Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Subtitle - Exact positioning from Figma */}
        <p className="absolute font-['Be_Vietnam_Pro',sans-serif] h-[39px] leading-[40.371px] left-1/2 -translate-x-1/2 not-italic text-[24.223px] text-white top-[400px] w-[484px] whitespace-pre-wrap z-10">
        Brand & Marketing Powered by Strategy
        </p>
      </section>
      
      <section className="relative w-full h-[570px]">
        <div className="absolute inset-0">
          <Image
            src="https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-22.svg"
            alt="Background"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 animate-fade-in [--animation-delay:200ms]">
          <h2 className="[font-family:'Manrope',Helvetica] font-extrabold text-[#1e1e1e] text-[44.4px] text-center tracking-[0] leading-[53.3px] mb-6 max-w-[581px]">
            Where Innovation Meets Business Growth
          </h2>
          <p className="[font-family:'Lato',Helvetica] font-normal text-[#1e1e1e] text-[19.8px] text-center tracking-[0] leading-[29.7px] mb-8 max-w-[638px]">
            We combine technology, automation &amp; operations to accelerate
            revenue and build sustainable global enterprises.
          </p>
          <Button className="h-auto px-8 py-[17px] bg-[linear-gradient(142deg,rgba(18,212,255,1)_0%,rgba(25,89,250,1)_100%)] [font-family:'Be_Vietnam_Pro',Helvetica] font-semibold text-white text-base rounded-md hover:opacity-90 transition-opacity">
            Learn More
          </Button>
        </div>
      </section>

      <section className="relative w-full py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4">
          <div className="flex items-center justify-center mb-12">
            <div className="relative w-full h-[3px] max-w-[95px]">
              <Image
                src="https://c.animaapp.com/mja62wx5a0Fegz/img/line-10.svg"
                alt="Line"
                width={95}
                height={3}
                className="w-full h-full"
                unoptimized
              />
            </div>
          </div>
          <h2 className="[font-family:'Manrope',Helvetica] font-semibold text-black text-[46.3px] tracking-[0] leading-[55.5px] text-center mb-12 animate-fade-in [--animation-delay:200ms]">
            Our Services
          </h2>
          <div className="relative overflow-hidden">
            <div className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide">
              {serviceCards.map((card, index) => (
                <Card
                  key={index}
                  className="flex-shrink-0 w-[345px] h-[501px] rounded-[13.69px] overflow-hidden border-0 animate-fade-in"
                  style={
                    {
                      "--animation-delay": `${400 + index * 100}ms`,
                    } as React.CSSProperties
                  }
                >
                  <CardContent className="relative p-0 h-full">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full p-11">
                      <h3 className="[font-family:'Manrope',Helvetica] font-semibold text-white text-[29.9px] tracking-[0] leading-[normal] max-w-[312px]">
                        {card.title}
                      </h3>
                      <Button
                        className={`h-auto w-[200px] px-8 py-[17px] [font-family:'Be_Vietnam_Pro',Helvetica] font-semibold text-white text-base rounded-md transition-opacity ${
                          card.buttonVariant === "gradient"
                            ? "bg-[linear-gradient(142deg,rgba(18,212,255,1)_0%,rgba(25,89,250,1)_100%)] hover:opacity-90"
                            : "bg-transparent border border-solid border-white hover:bg-white/10"
                        }`}
                      >
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="absolute top-1/2 right-4 -translate-y-1/2 w-[59px] h-[59px] bg-white rounded-full shadow-[0px_0px_19.8px_#000000] backdrop-blur-[3.6px] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <span className="[font-family:'Manrope',Helvetica] font-light text-black text-[38.9px] leading-[normal]">
                &gt;
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full py-20 bg-[#ebfbff]">
        <div className="max-w-[1209px] mx-auto px-4">
          <h2 className="[font-family:'Manrope',Helvetica] font-semibold text-black text-[54.6px] tracking-[0] leading-[65.5px] text-center mb-16 animate-fade-in [--animation-delay:200ms]">
            Why Brands Choose Ninexdevops
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUsCards.map((card, index) => (
              <Card
                key={index}
                className="h-[306px] rounded-[13.69px] overflow-hidden border-0 animate-fade-in"
                style={
                  {
                    "--animation-delay": `${400 + index * 100}ms`,
                  } as React.CSSProperties
                }
              >
                <CardContent className="relative p-0 h-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="relative z-10 flex items-start p-[58px]">
                    <h3 className="[font-family:'Manrope',Helvetica] font-extrabold text-white text-[29.9px] tracking-[0] leading-[normal] max-w-[411px]">
                      {card.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      </>
  );
}

