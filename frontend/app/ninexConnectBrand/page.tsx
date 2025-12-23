"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";

// Figma image assets - Updated from latest design
const imgRectangle16 = "https://www.figma.com/api/mcp/asset/dcec460f-69d8-4147-9f16-26e3e949b8d2";
const imgRectangle21 = "https://www.figma.com/api/mcp/asset/a071c02c-e557-4b9c-bff4-8ea47778bd55";
const imgRectangle5 = "https://www.figma.com/api/mcp/asset/bee4a0e2-a1a6-421c-9a00-e379da8beed2";
const imgRectangle6 = "https://www.figma.com/api/mcp/asset/aecfd7dd-c74c-4659-97ea-5180a89c9373";
const imgRectangle7 = "https://www.figma.com/api/mcp/asset/4c897bd3-34c8-4257-8249-eeea17924f50";
const imgRectangle8 = "https://www.figma.com/api/mcp/asset/a6f70925-18db-4b61-93fb-227a852dc403";
const imgRectangle23 = "https://www.figma.com/api/mcp/asset/75dd5050-845e-4778-989b-6b54525c7943";
const imgRectangle24 = "https://www.figma.com/api/mcp/asset/4814edf5-4f05-4d69-a95d-c4f581c51c40";
const imgRectangle25 = "https://www.figma.com/api/mcp/asset/355eafa9-4e0d-44f9-9789-de7b87478933";
const imgRectangle26 = "https://www.figma.com/api/mcp/asset/f09d1d40-db09-4596-96a6-b761c098d4c5";
const imgRectangle27 = "https://www.figma.com/api/mcp/asset/e7c52fc8-7990-4213-88bd-9d4c9dd9c5e6";
const imgRectangle28 = "https://www.figma.com/api/mcp/asset/e910f6e3-a441-444e-889a-a6d8cb7197a5";
const imgRectangle29 = "https://www.figma.com/api/mcp/asset/dab4c1c5-9431-4d00-b9f4-328718586479";
const imgRectangle30 = "https://www.figma.com/api/mcp/asset/b4ec9fa7-0803-46bc-82e6-016ec66c1926";
const imgFrame9 = "https://www.figma.com/api/mcp/asset/b448815a-21f3-45fe-8f7b-89d825f87867";
const img30661 = "https://www.figma.com/api/mcp/asset/285065b4-5cd9-4783-bba7-8c1577151571";

export default function NinexConnectBrandPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  
  const services = [
    {
      title: "IT Helpdesk & Tech Support",
      image: imgRectangle27,
      isActive: true,
    },
    {
      title: "Omni channel Customer Support",
      image: imgRectangle23,
      isActive: false,
    },
    {
      title: "Lead Generation & List Building",
      image: imgRectangle24,
      isActive: false,
    },
    {
      title: "Cold Calling & Tele-Sales Support",
      image: imgRectangle25,
      isActive: false,
    },
    {
      title: "Appointment Scheduling",
      image: imgRectangle26,
      isActive: false,
    },
    {
      title: "Market Research & Surveys",
      image: imgRectangle29,
      isActive: false,
    },
    {
      title: "Business Process Outsourcing (BPO)",
      image: imgRectangle28,
      isActive: false,
    },
    {
      title: "Remote Team Augmentation",
      image: imgRectangle30,
      isActive: false,
    },
  ];

  const whyChooseUs = [
    {
      title: "Human Support + \n Automation + Revenue \nThinking",
      image: imgRectangle5,
    },
    {
      title: "Experts in Scaling \n Support Teams \n Quickly",
      image: imgRectangle7,
    },
    {
      title: "Trained in Product,\n Sales & Retention \n Workflows",
      image: imgRectangle6,
    },
    {
      title: "Outcome-Driven\n Support,  Not Just \nTicket Handling",
      image: imgRectangle8,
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
    <div className="bg-white relative w-full min-h-screen">
      <Navigation />

      {/* Hero Section - Exact Figma Match */}
      <section className="relative w-full h-[calc(100vh-89px)] overflow-hidden">
        {/* Background Image with Gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={imgRectangle21}
            alt=""
            fill
            className="object-cover object-center"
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
              />
              <div className="absolute inset-0 bg-black mix-blend-color" />
            </div>
          </div>
        </div>

        {/* Nine Connect Logo - Exact positioning from Figma */}
        <div className="absolute h-[150.62px] left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2 w-[747px] z-10">
          
          <div className="absolute h-[120.861px] left-[10.95px]  w-[746.81px]">
            <Image
              src={"/images/ninexconnectlogo.png"}
              alt="NineXConnect Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Subtitle - Exact positioning from Figma */}
        <p className="absolute [font-family:'Lato',Helvetica] h-[39px] leading-[40.371px] left-1/2 -translate-x-1/2 not-italic text-[24.223px] text-white top-[400px] w-[484px] whitespace-pre-wrap z-10">
          Customer Support & Revenue Operations
        </p>
      </section>

      {/* Your Operational Backbone for Growth */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-['Manrope',sans-serif] text-[32px] md:text-[44px] font-semibold leading-[1.2] text-black capitalize mb-6">
              Your Operational Backbone for Growth
            </h2>
          </div>
          <div>
            <p className="font-['Lato',sans-serif] text-[19px] md:text-[20px] text-black leading-[29.662px] text-justify">
              Customer experience fuels revenue. Our expert teams manage support, sales funnels, helpdesks, tele-calling, and retention operations on your behalf — enabling your core teams to focus on product, strategy, and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Where Innovation Meets Business Growth */}
      <section className="relative w-full py-16 md:py-24 bg-white">
        <div className="absolute inset-0 bg-white opacity-10">
          <Image
            src={imgRectangle21}
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4">
          <h2 className="font-['Manrope',sans-serif] text-[32px] md:text-[44px] font-extrabold leading-[1.2] text-[#1f1f1f] capitalize mb-6">
            Where Innovation Meets Business Growth
          </h2>
          <p className="font-['Lato',sans-serif] text-[19px] md:text-[20px] text-[#1f1f1f] leading-[29.662px] mb-8 max-w-[638px] mx-auto">
            We combine technology, automation & operations to accelerate revenue and build sustainable global enterprises.
          </p>
          <button
            className="px-8 py-4 rounded-[6px] text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold"
            style={{
              backgroundImage:
                "linear-gradient(118.80369960021208deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
            }}
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Our Services */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-[#ebfbff]">
        <h2 className="font-['Manrope',sans-serif] text-[32px] md:text-[46px] font-semibold leading-[1.2] text-black text-center capitalize mb-12">
          Our Services
        </h2>

        <div className="relative overflow-x-auto pb-8">
          <div className="flex gap-6 min-w-max px-4 md:px-0">
            {services.map((service, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 w-[300px] md:w-[377px] h-[400px] md:h-[501px] rounded-[14px] overflow-hidden group"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 rounded-[14px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to top, rgba(0, 0, 0, 0) 32.706%, rgba(0, 0, 0, 1) 99.97%)",
                  }}
                />
                <div className="absolute top-10 left-8 right-8">
                  <h3 className="font-['Manrope',sans-serif] text-[24px] md:text-[30px] font-semibold text-white leading-normal capitalize">
                    {service.title}
                  </h3>
                </div>
                <button
                  className={`absolute bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[54px] flex items-center justify-center rounded-[6px] font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold text-white ${
                    service.isActive
                      ? ""
                      : "border border-white"
                  }`}
                  style={
                    service.isActive
                      ? {
                          backgroundImage:
                            "linear-gradient(118.80369960021208deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
                        }
                      : {}
                  }
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Brands Choose NineXConnect */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-[#ebfbff]">
        <h2 className="font-['Manrope',sans-serif] text-[32px] md:text-[55px] font-semibold leading-[1.2] text-black text-center capitalize mb-12">
          Why Brands Choose NineXConnect
        </h2>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {whyChooseUs.map((item, index) => (
            <div
              key={index}
              className="relative h-[250px] md:h-[306px] rounded-[14px] overflow-hidden group"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
              <div
                className="absolute inset-0 rounded-[14px]"
                style={{
                  backgroundImage:
                    index === 0
                      ? "linear-gradient(87.49791084050521deg, rgba(0, 0, 0, 0) 1.9517%, rgba(0, 0, 0, 1) 99.958%)"
                      : index === 1
                      ? "linear-gradient(-89.13340668530228deg, rgba(0, 0, 0, 0) 27.063%, rgba(0, 0, 0, 1) 99.615%)"
                      : index === 2
                      ? "linear-gradient(to left, rgba(0, 0, 0, 0) 32.669%, rgba(0, 0, 0, 1) 100%)"
                      : "linear-gradient(-89.78228154155798deg, rgba(0, 0, 0, 0) 0.1076%, rgba(0, 0, 0, 1) 74.068%)",
                }}
              />
              <div className="absolute p-10 top-[40%] left-6 right-6 -translate-y-1/2">
                <h3 className="font-['Manrope',sans-serif] whitespace-pre-line text-[24px] md:text-[30px] font-semibold text-white leading-normal capitalize">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work With Us */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-white">
        <h2 className="font-['Manrope',sans-serif] text-[40px] md:text-[55px] font-semibold leading-[1.2] text-black text-center capitalize mb-16">
          Work with us
        </h2>

        <div className="max-w-7xl mx-auto">
          {/* Ready to Build Section */}
          <div className="border border-[#bdbdbd] rounded-[11px] p-8 md:p-12 mb-8 w-full">
            <div className="grid w-full md:grid-cols-2 gap-8  items-start">
            <div className="hidden md:block" />
            <div className="flex flex-col w-full  items-start">
                <h3 className="font-['Manrope',sans-serif] text-[28px] md:text-[36px] font-semibold leading-[1.2] text-black capitalize mb-4">
                  Ready to Build Your Business with Confidence?
                </h3>
                <p className="font-['Lato',sans-serif] text-[20px] md:text-[25px] text-black leading-[35.691px] mb-6">
                  Let&apos;s power your growth, while you focus on your vision.
                </p>
                <button
                  className="px-8 py-4 rounded-[6px] text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold"
                  style={{
                    backgroundImage:
                      "linear-gradient(118.80369960021208deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
                  }}
                >
                  Get a Quote
                </button>
              </div>
              
            </div>
          </div>

          {/* Join Our Team & Nine X */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-[#bdbdbd] rounded-[11px] p-8">
              <h3 className="font-['Manrope',sans-serif] text-[28px] md:text-[36px] font-semibold leading-[1.2] text-black capitalize mb-4">
                Join our team
              </h3>
              <p className="font-['Lato',sans-serif] text-[20px] md:text-[25px] text-black leading-[35.691px] mb-6">
                See current job openings.
              </p>
              <button
                className="px-8 py-4 rounded-[6px] text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold"
                style={{
                  backgroundImage:
                    "linear-gradient(118.80369960021208deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
                }}
              >
                Learn More
              </button>
            </div>

            <div className="border border-[#bdbdbd] rounded-[11px] p-8">
              <h3 className="font-['Manrope',sans-serif] text-[28px] md:text-[36px] font-semibold leading-[1.2] text-black capitalize mb-4">
                Nine x
              </h3>
              <p className="font-['Lato',sans-serif] text-[20px] md:text-[25px] text-black leading-[35.691px] mb-6">
                A specialised AI division delivering digital transformation across businesses.
              </p>
              <button
                className="px-8 py-4 rounded-[6px] text-white font-['Be_Vietnam_Pro',sans-serif] text-base font-semibold"
                style={{
                  backgroundImage:
                    "linear-gradient(118.80369960021208deg, rgba(18, 212, 255, 1) 9.7108%, rgba(25, 89, 250, 1) 90.289%)",
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="w-full px-4 md:px-8 lg:px-16 xl:px-24 py-16 md:py-24 bg-white">
        <h2 className="font-['Manrope',sans-serif] text-[40px] md:text-[55px] font-semibold leading-[1.2] text-black text-center uppercase mb-12">
          FAQs
        </h2>

        <div className="max-w-6xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-[17px] border transition-colors ${
                openFaqIndex === index
                  ? "bg-gradient-to-r from-[#12D4FF] to-[#1959FA] border-transparent"
                  : "bg-[#eef8fa] border-transparent"
              }`}
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left"
              >
                <span
                  className={`font-['Manrope',sans-serif] text-[18px] md:text-[21px] font-semibold leading-[1.2] capitalize pr-4 ${
                    openFaqIndex === index ? "text-white" : "text-[#373737]"
                  }`}
                >
                  {faq.question}
                </span>
                {openFaqIndex === index ? (
                  <ChevronUp className="w-6 h-6 md:w-8 md:h-8 text-white flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 md:w-8 md:h-8 text-[#1959FA] flex-shrink-0" />
                )}
              </button>
              {openFaqIndex === index && faq.answer && (
                <div className="px-6 md:px-8 pb-6">
                  
                    <p className="font-['Lato',sans-serif] text-[16px] md:text-[19px] text-white leading-[26.978px] whitespace-pre-line">
                      {faq.answer}
                    </p>
                  
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
