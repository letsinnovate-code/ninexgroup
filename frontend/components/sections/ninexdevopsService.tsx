"use client";

import React, { useState } from "react";
import Image from "next/image";

const navigationLinks = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "What We Do", href: "#what-we-do", isActive: true },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const capabilities = [
  {
    image: "images/ninexdevopService3.png",
    title: "Business Intelligence & Decision Analytics",
    description:
      "We turn raw operational and financial data into strategic insights that improve productivity, customer experience, and profitability.",
    alt: "Business Intelligence Dashboard",
  },
  {
    image: "images/ninexdevopService4.png",
    title: "Performance Dashboards & Real-time Reporting",
    description:
      "Custom dashboards for sales, marketing, customer support, finance, and operations—accessible anytime on any device.",
    alt: "Performance Dashboard Interface",
  },
  {
    image: "images/ninexdevopService5.png",
    title: "Predictive & Advanced Analytics",
    description:
      "AI/ML-powered models that forecast demand, detect risks, predict churn, and optimize resource allocation.",
    alt: "Advanced Analytics Visualization",
  },
];

const impactCards = [
  {
    title: "Growth",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "Efficiency And Savings",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "Agility And Time To Market",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    title: "Experience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const footerSections = [
  {
    title: "Who We Are",
    links: [
      "Purpose Led",
      "Performance Driven",
      "Future Ready",
      "Leadership",
      "Our History",
    ],
  },
  {
    title: "What We Do",
    links: ["Industries", "Our Brands", "Global Presence"],
  },
  {
    title: "Careers",
    links: ["Find A Job", "Leadership Programs", "Tech Opportunities"],
  },
];

export const NinexdevopsService = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    message: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#f6f6f6] overflow-x-hidden">



      <main className="relative">
        <section
          className="relative w-full h-[calc(100vh-89px)]  flex flex-col md:flex-row gap-0 overflow-hidden"
          aria-label="Hero section"
        >
          <div className="relative w-full  h-[calc(100vh-89px)]  bg-[linear-gradient(286deg,_#000F68_41.36%,_#890091_95.58%)] overflow-hidden">
            <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-[135px] z-10">
              <h1 className="[font-family:'Manrope-SemiBold',Helvetica] font-semibold text-[43.552px] font-semibold capitalize leading-normal text-white mb-4 max-w-[453px]">
                Web &amp; Mobile App Development
              </h1>
              <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-[#ffffff] text-base md:text-[19.8px] text-justify tracking-[0] leading-[29.7px] max-w-[482px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-[760.056px] h-full bg-[url('/images/ninexdevopService.png')] bg-cover bg-center"></div>
          </div>


        </section>

        <section
          className="relative w-full py-12 md:py-20 bg-white"
          aria-labelledby="data-decisions-heading"
        >
          <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
            <Image
              className="w-full md:w-[508px] h-auto md:h-[453px] object-cover"
              alt="Data analytics visualization"
              src="/images/ninexdevopService2.png"
              width={508}
              height={453}
            />

            <div className="flex-1">
              <h2
                id="data-decisions-heading"
                className="[font-family:'Manrope-SemiBold',Helvetica] font-semibold text-black text-3xl md:text-[44.4px] tracking-[0] leading-[53.3px] mb-6"
              >
                Data That Drives Decisions
              </h2>

              <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-black text-base md:text-[19.8px] tracking-[0] leading-[29.7px]">
                Our analytics uncover meaningful trends across your marketing,
                sales, and customer journeys. With real-time dashboards and
                performance tracking, you get the visibility needed to make
                smarter, faster business decisions.
              </p>
            </div>
          </div>
        </section>

        <section
          className="relative w-full py-12 md:py-20 bg-[#f6f6f6]"
          aria-labelledby="capabilities-heading"
        >
          <div className="max-w-[1200px] mx-auto px-4">
            <h2
              id="capabilities-heading"
              className="[font-family:'Manrope-SemiBold',Helvetica] font-semibold text-black text-3xl md:text-[46.3px] tracking-[0] leading-[55.5px] text-center mb-6"
            >
              Our Capabilities
            </h2>

            <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-black text-base md:text-[19.8px] text-center tracking-[0] leading-[29.7px] mb-12 max-w-[787px] mx-auto">
              We transform scattered business data into clear, actionable
              insights. From real-time performance dashboards to predictive
              forecasting, our analytics systems help you make faster, smarter,
              and revenue-focused decisions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => (
                <article
                  key={index}
                  className="w-full"
                >
                  <Image
                    className="w-full h-[246px] object-cover"
                    alt={capability.alt}
                    src={capability.image}
                    width={400}
                    height={246}
                    unoptimized
                  />

                  <div className="w-full bg-[#ffffff] rounded-b-[4px] border border-solid border-[#ececec] pt-[28px] px-6 md:px-[48px] pb-8">
                    <h3 className="[font-family:'Manrope-Bold',Helvetica] font-bold text-[#585858] text-lg md:text-[20.4px] tracking-[0] leading-[27.4px] mb-4">
                      {capability.title}
                    </h3>

                    <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-[#585858] text-base md:text-[19.8px] tracking-[0] leading-[29.7px] mb-6">
                      {capability.description}
                    </p>

                    <button
                      type="button"
                      className="w-[171px] h-11 rounded bg-[linear-gradient(90deg,rgba(225,20,254,1)_0%,rgba(39,73,255,1)_100%)] hover:opacity-90 transition-opacity flex items-center justify-center"
                    >
                      <span className="[font-family:'Lato-Regular',Helvetica] font-normal text-[#ffffff] text-[17.1px] tracking-[0] leading-[25.6px]">
                        Learn More
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative w-full py-12 md:py-20 bg-white"
          aria-labelledby="impact-heading"
        >
          <div className="max-w-[1200px] mx-auto px-4">
            <h2
              id="impact-heading"
              className="[font-family:'Manrope-SemiBold',Helvetica] font-semibold text-black text-3xl md:text-[46.3px] text-center tracking-[0] leading-[55.5px] mb-6"
            >
              Impact We Create
            </h2>

            <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-black text-base md:text-[19.8px] text-center tracking-[0] leading-[29.7px] mb-12 max-w-[787px] mx-auto">
              We transform scattered business data into clear, actionable
              insights. From real-time performance dashboards to predictive
              forecasting, our analytics systems help you make faster, smarter,
              and revenue-focused decisions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {impactCards.map((card, index) => (
                <article
                  key={index}
                  className="bg-white rounded-lg relative border border-solid border-[#ececec] p-8"
                >
                  <div className="w-full h-[9px] absolute top-0 left-0 rounded-t-lg bg-[linear-gradient(90deg,rgba(39,73,255,1)_0%,rgba(225,20,254,1)_100%)] mb-6" />
                  <h3
                    className="[font-family:'Manrope-Bold',Helvetica] font-bold text-black text-2xl md:text-3xl tracking-[0] leading-[36.0px] mb-6"
                  >
                    {card.title}
                  </h3>

                  <p
                    className="[font-family:'Lato-Regular',Helvetica] font-normal text-black text-base md:text-[19.8px] tracking-[0] leading-[29.7px]"
                  >
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 lg:py-24 px-4 md:px-8 bg-white">
          <div className="container max-w-[1400px] mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A0A0A]">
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

        <section
          className="relative w-full py-12 md:py-20 bg-[#ffffff]"
          aria-labelledby="contact-heading"
        >
          <div className="max-w-[1200px] mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="translate-y-[-1rem] animate-fade-in opacity-0 p-28 [--animation-delay:600ms]  p-32">
                <h2
                  id="contact-heading"
                  className="[font-family:'Manrope-SemiBold',Helvetica] font-semibold text-[#626262] text-3xl md:text-[46.3px] tracking-[0] leading-[55.5px] mb-6"
                >
                  Get In Touch
                </h2>

                <p className="[font-family:'Lato-Regular',Helvetica] font-normal text-[#626262] text-base md:text-[19.8px] tracking-[0] leading-[29.7px]">
                  Need more information?
                  <br />
                  We will take approximately 3-5 working days to respond to your
                  enquiry.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="w-full"
              >
                <div className="relative mb-4">
                  <label
                    htmlFor="name"
                    className="block mb-2 [font-family:'Manrope-Regular',Helvetica] font-normal text-[#959595] text-sm tracking-[0] leading-[normal]"
                  >

                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    className="w-full h-[55px] bg-white rounded-[7px] border border-solid border-[#e5e7eb] px-[25px] [font-family:'Manrope-Regular',Helvetica] font-normal text-black text-sm"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="flex w-full gap-4 justify-between">
                  <div className="relative mb-4 w-full">
                    <label
                      htmlFor="email"
                      className="block mb-2 [font-family:'Manrope-Regular',Helvetica] font-normal text-[#959595] text-sm tracking-[0] leading-[normal]"
                    >

                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      className="w-full h-[55px] bg-white rounded-[7px] border border-solid border-[#e5e7eb] px-[25px] [font-family:'Manrope-Regular',Helvetica] font-normal text-black text-sm"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="relative mb-4 w-full">
                    <label
                      htmlFor="phone"
                      className="block mb-2 [font-family:'Manrope-Regular',Helvetica] font-normal text-[#959595] text-sm tracking-[0] leading-[normal]"
                    >

                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      aria-required="true"
                      className="w-full h-[55px] bg-white rounded-[7px] border border-solid border-[#e5e7eb] px-[25px] [font-family:'Manrope-Regular',Helvetica] font-normal text-black text-sm"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
                <div className="relative mb-4">
                  <label
                    htmlFor="website"
                    className="block mb-2 [font-family:'Manrope-Regular',Helvetica] font-normal text-[#959595] text-sm tracking-[0] leading-[normal]"
                  >

                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    required
                    aria-required="true"
                    className="w-full h-[55px] bg-white rounded-[7px] border border-solid border-[#e5e7eb] px-[25px] [font-family:'Manrope-Regular',Helvetica] font-normal text-black text-sm"
                    placeholder="Enter your website URL"
                  />
                </div>

                <div className="relative mb-4">
                  <label
                    htmlFor="message"
                    className="block mb-2 [font-family:'Manrope-Regular',Helvetica] font-normal text-[#959595] text-sm tracking-[0] leading-[normal]"
                  >

                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full h-[146px] bg-white rounded-[7px] border border-solid border-[#e5e7eb] p-[20px] [font-family:'Manrope-Regular',Helvetica] font-normal text-black text-sm resize-none"
                    placeholder="Enter your message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-16 rounded-md bg-[linear-gradient(90deg,rgba(225,20,254,1)_0%,rgba(25,89,250,1)_100%)] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="[font-family:'Manrope-Medium',Helvetica] font-medium text-white text-base text-center tracking-[0] leading-[normal]">
                    Submit
                  </span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>


    </div>
  );
};