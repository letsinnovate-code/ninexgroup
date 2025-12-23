"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
// Public folder images - use string paths instead of imports
const imgRectangle21 = "/images/rectangle21.png";
const img30661 = "/images/30661.png";


// Figma image assets - Updated with latest URLs
const imgHeroImage = "https://www.figma.com/api/mcp/asset/011a734f-a1a3-416b-bf9a-ebb5118c288f";
// Node 1-721 images for second section
const imgCorporateBusinessHandshakeBusinessPartners1 = "https://www.figma.com/api/mcp/asset/096710b5-6164-4e15-a859-2cd3bb71a169";
const imgCorporateBusinessHandshakeBusinessPartners2 = "https://www.figma.com/api/mcp/asset/603a5998-59dd-4159-a545-52e0b295f844";
const img21510037871 = "https://www.figma.com/api/mcp/asset/73081fa2-ab4b-4fbc-9546-f14c3461ff31";
const img21510037872 = "https://www.figma.com/api/mcp/asset/2e8272ba-a67f-4ccd-89f6-f56d74c0b04e";
const img21510037873 = "https://www.figma.com/api/mcp/asset/61008d6d-8d99-4d4e-b36a-8976543e8e4e";
const imgRectangle2Brand = "https://www.figma.com/api/mcp/asset/12e8d64b-ef7a-4c9c-9a18-635e69a6df0b";
const imgRectangle2Tech = "https://www.figma.com/api/mcp/asset/454e02ed-adda-4ca4-91e7-67ba1fe6fe16";
const imgRectangle3 = "https://www.figma.com/api/mcp/asset/c5e7323b-eec5-47a9-b072-eb9a75978601";
const imgRectangle4 = "https://www.figma.com/api/mcp/asset/264da9ec-15fc-4dd7-b09c-5a30e28f6d0a";

export default function CleaningServicePage() {
  const [handshakeImageError, setHandshakeImageError] = React.useState(false);
  const [handshakeImageSrc, setHandshakeImageSrc] = React.useState(imgCorporateBusinessHandshakeBusinessPartners2);
  
  React.useEffect(() => {
    // Pre-check if the Figma image is accessible (only on client side)
    if (typeof window !== 'undefined') {
      const img = new window.Image();
      img.onerror = () => {
        console.error("Business handshake image failed to load, using fallback");
        setHandshakeImageError(true);
        setHandshakeImageSrc("https://api.builder.io/api/v1/image/assets/TEMP/4bc2fb9665f97042dd486dcd3843b9bf6522fb2e?width=2042");
      };
      img.onload = () => {
        // Image loaded successfully, keep using Figma URL
        setHandshakeImageError(false);
      };
      img.src = imgCorporateBusinessHandshakeBusinessPartners2;
    }
  }, []);
  
  const stats = [
    { number: "10k", suffix: "+", label: "Complete project" },
    { number: "20", suffix: "+", label: "Industries" },
    { number: "98", suffix: "%", label: "Client Retention" },
  ];
  const services = [
    {
      title: "Brand & Marketing powered by",
      logo: "https://api.builder.io/api/v1/image/assets/TEMP/f312540a91c672bd2bc1cf43b318e6328779d0ce?width=362",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/64404a1cf4ba8b8250871448cb5d9eee0b325323?width=738",
      height: "h-[556px]",
    },
    {
      title: "Smart Technology & Automation",
      logo: "https://api.builder.io/api/v1/image/assets/TEMP/2115eae5502ac02470fb9c99802a6644c667d38e?width=426",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c31d934c1a08690024630366a14bcfc81242e0ca?width=782",
      height: "h-[266px]",
    },
    {
      title: "Customer Support & Revenue Ops",
      logo: "https://api.builder.io/api/v1/image/assets/TEMP/019ab2f4a05be9a3dec18e5aa06a098acba270ce?width=462",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/03b13840bc9b70bddd73c9f55238e340df029e34?width=738",
      height: "h-[556px]",
    },
    {
      title: "Business Setup, Expansion & Manufacturing",
      logo: "https://api.builder.io/api/v1/image/assets/TEMP/aadfe29761d3a31d9ee0f961f01e7e9047f07412?width=396",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ff166b89a8610339f7454e93fa6fa497113aecab?width=782",
      height: "h-[265px]",
    },
  ];

  return (
    <div className="bg-white relative w-full min-h-screen">
      <Navigation />

      {/* Hero Section - Exact from Figma */}
      <section className="relative w-full h-[500px] md:h-[calc(100vh-80px)] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={imgHeroImage}
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 md:px-[135px] py-[104px] gap-10">
          <div className="flex flex-col items-center text-center gap-6">
            <h1 className="font-['Be_Vietnam_Pro',sans-serif] font-bold text-[32px] md:text-[52px] leading-[1.15] text-white max-w-[573px]">
              Building Businesses That Last.
            </h1>
            <p className="font-['Be_Vietnam_Pro',sans-serif] font-normal text-base md:text-[18px] leading-[30px] text-white max-w-[543px]">
              We power branding, technology, operations & global scaling so you can focus on growth.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-[25px] items-center justify-center">
            <button
              className="px-8 py-[17px] rounded-[6px] text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold"
              style={{
                backgroundImage:
                  "linear-gradient(113.61118716803945deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
              }}
            >
              Get Started
            </button>
            <button className="px-8 py-[17px] rounded-[6px] border border-white text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold hover:bg-white/10 transition-colors">
              Talk to an Expert
            </button>
          </div>
        </div>
      </section>

      {/* Your Extended Business Team Section - Using Node 1-721 complex structure */}
      <section className="w-full px-4 md:px-[135px] py-[75px] bg-white relative">
        <div className="max-w-7xl h-[calc(100vh-80px)] grid md:grid-cols-2 retative items-center">
          {/* Text Content - LEFT SIDE */}
          <div className="flex flex-col   gap-8">
            <div className="flex flex-col gap-8">
              <h2 className="font-['Montserrat',sans-serif] font-bold text-[32px] md:text-[44px] leading-[1.2] text-[#1f1f1f] max-w-[463px]">
                Your Extended Business Team
              </h2>
              <p className="font-['Lato',sans-serif] font-normal text-base md:text-[20px] leading-[30px] text-[#666] max-w-[516px]">
                NinexGroup helps organizations create strong brands, scalable tech, profitable operations & global market presence.
              </p>

              {/* Stats - Exact gradient styling from Figma */}
              <div className="flex flex-wrap gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="flex flex-col">
                    <div className="font-['Manrope',sans-serif] font-extrabold text-[40px] md:text-[50px] leading-[60px] text-[#0d0d0d]">
                      {stat.number}
                      <span
                        className="bg-clip-text bg-gradient-to-b from-[#12d4ff] to-[#1959fa]"
                        style={{ WebkitTextFillColor: "transparent" }}
                      >
                        {stat.suffix}
                      </span>
                    </div>
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base leading-[30px] text-black mt-[5px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <button
              className="bg-[#000121] px-9 py-4 rounded-[6px] text-white font-['Poppins',sans-serif] text-base font-semibold w-fit"
            >
              Learn More
            </button>
          </div>
{/* Right Side Image */}
          <div className="h-[748px]  w-[1083.5px] absolute right-[-160px] top-[calc(50%-300px)]">
          <Image src={ "/images/cleaningService.webp"} alt="Cleaning Service" fill className="   h-[772.514px]" />
          </div>
        </div>
      </section>
      
       {/* Why Businesses Choose Us Section - Exact layout from Figma */}
    <section className="w-full bg-[#000121] py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-[135px] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 1440 1404" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g opacity="0.2">
              <path d="M28.9376 0.180176H0.439697L42.8552 41.9329C45.6121 44.268 45.9774 45.7956 42.8552 49.2231L1.10244 90.9759L30.2631 91.6386L61.412 60.4897C73.6064 49.8859 68.0394 36.631 61.412 31.3291L28.9376 0.180176Z" stroke="#555555" strokeWidth="0.360229"/>
            </g>
          </svg>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
          
          <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 md:mb-16">
          <h2 className="text-white font-['Montserrat'] text-3xl md:text-[44px] font-bold leading-[120%] uppercase">
            OUR Services
          </h2>
          <p className="text-white font-['Lato'] text-lg md:text-xl leading-[30px] max-w-[438px]">
            Four specialized verticals working together as one business growth engine.
          </p>
        </div>
      </div>
        
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          <div className="relative overflow-hidden rounded-lg group h-[556px]">
            <Image 
              src={services[0].image}
              alt={services[0].title}
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-['Lato'] text-[15px] leading-[30px] mb-2">
                {services[0].title}
              </p>
              <Image 
                src={services[0].logo}
                alt="Logo"
                width={181}
                height={26}
                className="mb-4"
                unoptimized
              />
              <Link 
                href="/services/branding"
                className="inline-flex items-center justify-center px-5 py-3 rounded border border-white bg-black/60 backdrop-blur-sm text-white font-['Be_Vietnam_Pro'] text-[11px] font-semibold hover:bg-white/20 transition-colors w-fit"
              >
                Explore Solutions
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="relative overflow-hidden rounded-lg group h-[266px]">
              <Image 
                src={services[1].image}
                alt={services[1].title}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-['Lato'] text-[15px] leading-[30px] mb-2">
                  {services[1].title}
                </p>
                <Image 
                  src={services[1].logo}
                  alt="Logo"
                  width={213}
                  height={26}
                  className="mb-4"
                  unoptimized
                />
                <Link 
                  href="/services/technology"
                  className="inline-flex items-center justify-center px-5 py-3 rounded border border-white bg-black/60 backdrop-blur-sm text-white font-['Be_Vietnam_Pro'] text-[11px] font-semibold hover:bg-white/20 transition-colors w-fit"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-lg group h-[265px]">
              <Image 
                src={services[3].image}
                alt={services[3].title}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-['Lato'] text-[15px] leading-[30px] mb-2">
                  {services[3].title}
                </p>
                <Image 
                  src={services[3].logo}
                  alt="Logo"
                  width={198}
                  height={26}
                  className="mb-4"
                  unoptimized
                />
                <Link 
                  href="/services/business-setup"
                  className="inline-flex items-center justify-center px-5 py-3 rounded border border-white bg-black/60 backdrop-blur-sm text-white font-['Be_Vietnam_Pro'] text-[11px] font-semibold hover:bg-white/20 transition-colors w-fit"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg group h-[556px]">
            <Image 
              src={services[2].image}
              alt={services[2].title}
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-['Lato'] text-[15px] leading-[30px] mb-2">
                {services[2].title}
              </p>
              <Image 
                src={services[2].logo}
                alt="Logo"
                width={231}
                height={26}
                className="mb-4"
                unoptimized
              />
              <Link 
                href="/services/support"
                className="inline-flex items-center justify-center px-5 py-3 rounded border border-white bg-black/60 backdrop-blur-sm text-white font-['Be_Vietnam_Pro'] text-[11px] font-semibold hover:bg-white/20 transition-colors w-fit"
              >
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      

    
    </section>

      {/* Quote Section - Exact from Figma */}
      <section className="w-full px-4 md:px-[135px] h-[4000px] py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl h-screen  flex justify-between mx-auto">
        <div className="mb-16">
            <h2 className="font-['Montserrat',sans-serif] font-bold text-[32px] md:text-[44px] leading-[1.2] text-black mb-4">
              WHY <br /> BUSINESSES <br /> CHOOSE US
            </h2>
            <p className="font-['Lato',sans-serif] font-normal text-base md:text-[20px] leading-[30px] text-[#666] max-w-[438px]">
            We don&apos;t just deliver services, we build growth engines that scale with you.
          </p>
          </div>
          <div className=" w-full flex relative gap-4">
            <div className="w-[174px] h-[174px] absolute top-[90px] left-[calc(50%-78px)]  rotate-45 rounded-[21px] bg-[#D9D9D9]"></div>
            <div className="w-[174px] h-[174px] absolute bottom-[130px] right-[calc(50%-100px)] rotate-45 rounded-[21px] bg-[#D9D9D9]"></div>
            <div className="w-[174px] h-[174px] absolute bottom-[calc(50%-60px)] left-[220px] rotate-45 rounded-[21px] bg-[#D9D9D9]"></div>
            <div className="w-[174px] h-[174px] absolute bottom-[calc(50%-60px)] right-[200px] rotate-45 rounded-[21px] bg-[#D9D9D9]"></div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
