"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Note: Manrope font is imported globally in app/layout.tsx and available via font-manrope class
// All sections below use font-manrope for headings and titles

const img30661 = "https://www.figma.com/api/mcp/asset/285065b4-5cd9-4783-bba7-8c1577151571";
// Fallback to builder.io URL since Figma URL returns 404
const imgRectangle21 = "https://api.builder.io/api/v1/image/assets/TEMP/1cd8805d4043cc18c127a9d77541527cbda8f9a6?width=2972";

export default function NinexScaleBrandPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const services = [
    {
      title: "Manufacturing",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c5dd3bac475622d841264e8071c1778ad9e0930f?width=754",
    },
    {
      title: "Business Setup (Foundation Stage)",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/3a9f535053919047f29ca457be539b842e1be7c4?width=754",
    },
    {
      title: "Digital Infrastructure Development",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/7ecb1c307f411efa226c841a17ae5898d2f0db01?width=752",
    },
    {
      title: "Marketing & Branding (Scaling Businesses)",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/8cf1f06fca2c4ab6ff4c4baac400ca06a835fa7f?width=754",
    },
    {
      title: "Ongoing Support & Optimization",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=754",
    },
  ];

  const whyChooseUs = [
    {
      title: "Trusted Manufacturing & \n Vendor Network",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a62e5dca5a022adb0d6607d7a200c63eba2c712a?width=1190",
    },
    {
      title: "End-to-End \n Expansion Support",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/55375d2789630674b64804d1274ce0197003b1bd?width=1190",
    },
    {
      title: "Strong Local \n Market Intelligence",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/c9a08894711ff8b22507d45af97b9e0e92d612d9?width=1190",
    },
    {
      title: "Scalable GTM & \n Sales Enablement",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a2c7bdac88ab2da6dc89232c74f1534aab1ea6be?width=1190",
    },
  ];

  const faqs = [
    {
      question: "How is NinexGroup different from a normal agency or outsourcing company?",
      answer:
        "Unlike traditional agencies that offer only one service, NinexGroup delivers strategy + execution + long-term operations under one roof.\n\nWe don't just deliver a project — we become your extended business team.",
    },
    {
      question: "Do you work with startups or only large companies?",
      answer: "",
    },
    {
      question: "What does NinexGroup do?",
      answer: "",
    },
    {
      question: "Which industries do you serve?",
      answer: "",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative w-full h-[calc(100vh-89px)] overflow-hidden">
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
          
          <div className="absolute h-[120.861px] left-[10.95px]  w-[746.81px]">
            <Image
              src={"/images/ninexscalelogo.png"}
              alt="NineXConnect Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Subtitle - Exact positioning from Figma */}
        <p className="absolute [font-family:'Lato',Helvetica] h-[39px] leading-[40.371px] left-1/2 -translate-x-1/2 not-italic text-[24.223px] text-white top-[400px]  whitespace-pre-wrap z-10">
        Business Expansion, Manufacturing & Market Entry
        </p>
      </section>

      {/* Taking Businesses Beyond Borders */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="[font-family:'Manrope',Helvetica] text-[46.27px] font-semibold leading-[120%] text-black capitalize mb-6">
              Taking Businesses Beyond Borders
            </h2>
          </div>
          <div>
            <p className="font-lato text-lg md:text-[20px] text-black leading-[150%] text-justify">
              NinexScale partners with businesses that are ready to grow, diversify, or expand into new markets — especially India. We provide end-to-end market entry, manufacturing support, operational setup, product sourcing, regulatory compliance, and sales enablement. From foundation to expansion, we manage what it takes to scale sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* Where Innovation Meets Business Growth */}
      <section className="w-full flex flex-col items-center justify-center px-4 bg-[url('/images/bgNinexscale.png')] h-screen bg-cover bg-center md:px-8 lg:px-16 xl:px-24 py-16 md:py-20 ">
        <div className="max-w-5xl flex flex-col items-center justify-center mx-auto text-center">
          <h2 className="[font-family:'Manrope',Helvetica] text-[46.27px] font-semibold leading-[120%] text-black w-[581px] mb-20 capitalize mb-6">
            Where Innovation Meets Business Growth
          </h2>
          <p className="font-lato text-lg md:text-[20px] text-[#1F1F1F] leading-[150%] mb-8 max-w-[638px] mb-20 mx-auto">
            We combine technology, automation & operations to accelerate revenue and build sustainable global enterprises.
          </p>
          <button className="flex w-[200px] px-[32px] py-[17px] justify-center items-center gap-[10px] rounded-[6px] bg-[linear-gradient(98deg,_#12D4FF_9.71%,_#1959FA_90.29%)]">
            Learn More
          </button>
        </div>
      </section>

      {/* Our Services */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-20 bg-white">
        <h2 className="[font-family:'Manrope',Helvetica] text-[46.27px] font-semibold leading-[120%] text-black text-center capitalize mb-12">
          Our Services
        </h2>
        
        <div className="relative overflow-x-auto pb-8">
          <div className="flex gap-6 min-w-max px-4 md:px-0">
            {services.map((service, index) => (
              <div key={index} className="relative flex-shrink-0 w-[300px] md:w-[377px] h-[400px] md:h-[501px] rounded-[14px] overflow-hidden group">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-8 left-8 right-8">
                  <h3 className="[font-family:'Manrope',Helvetica] text-[23.27px] font-semibold leading-[120%] text-white capitalize">
                    {service.title}
                  </h3>
                </div>
                <button className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[54px] flex items-center justify-center gap-2 rounded-md border border-white text-white font-be-vietnam-pro text-base font-semibold hover:bg-white/10 transition-colors">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Brands Choose NinexScale */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-20 bg-white">
        <h2 className="[font-family:'Manrope',Helvetica] text-[46.27px] font-semibold leading-[120%] text-black text-center capitalize mb-12">
          Why Brands Choose NinexScale
        </h2>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="relative h-[250px] md:h-[306px] rounded-[14px] overflow-hidden group">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute top-6 left-6 right-6">
                <h3 className="[font-family:'Manrope',Helvetica] p-10 text-[25.27px] whitespace-pre-line font-semibold leading-[120%] text-white capitalize">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

