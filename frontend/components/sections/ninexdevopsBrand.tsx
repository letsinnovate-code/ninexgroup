import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import Image from "next/image";

const imgRectangle21 = "https://api.builder.io/api/v1/image/assets/TEMP/1cd8805d4043cc18c127a9d77541527cbda8f9a6?width=2972";
const img30661 = "https://www.figma.com/api/mcp/asset/285065b4-5cd9-4783-bba7-8c1577151571";
const navigationItems = [
  { label: "Who We Are", href: "#who-we-are" },
  { label: "What We Do", href: "#what-we-do", active: true },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

const serviceCards = [
  {
    title: "Artificial Intelligence \n Solutions",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-27.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Web & Mobile App\n Development",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-23.png",
    buttonVariant: "gradient" as const,
  },
  {
    title: "Full-stack Software \n Development",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-24.png",
    buttonVariant: "outline" as const,
  },
  {
    title: "Cyber Security & \n Risk Management",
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
    title: `Engineering + Automation +  Performance Under One Roof`,
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5.png",
  },
  {
    title: "End-to-end \n Development & \n Long-term Support",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-2.png",
  },
  {
    title: "Secure, Future-\nready & Scalable \n Tech",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-1.png",
  },
  {
    title: "Tailored To Business \n Goals, Not Generic \n Templates",
    image: "https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-5-3.png",
  },
];

const faqItems = [
  {
    question:
      "How Is Ninexgroup Different From A Normal Agency Or Outsourcing Company?",
    answer:
      "Unlike traditional agencies that offer only one service, NinexGroup delivers strategy + execution + long-term operations under one roof.\n\nWe don't just deliver a project — we become your extended business team.",
    defaultOpen: true,
  },
  {
    question: "Do You Work With Startups Or Only Large Companies?",
    answer: "",
    defaultOpen: false,
  },
  {
    question: "What Does Ninexgroup Do?",
    answer: "",
    defaultOpen: false,
  },
  {
    question: "Which Industries Do You Serve?",
    answer: "",
    defaultOpen: false,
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

const footerLinks = [
  "Terms of use",
  "Disclaimer",
  "Privacy Policy",
  "Sitemap",
  "Contact Us",
];

export default function NinexdevopsBrand() {
  return (
    <div
      className="relative w-full min-h-screen bg-white overflow-hidden"
      data-model-id="6:6263"
    >
     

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
          
          <div className="absolute h-[120.861px] left-[10.95px]  w-[746.81px]">
            <Image
              src={"/images/ninexdevopslogo.png"}
              alt="NineXConnect Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Subtitle - Exact positioning from Figma */}
        <p className="absolute [font-family:'Lato',Helvetica] h-[39px] leading-[40.371px] left-1/2 -translate-x-1/2 not-italic text-[24.223px] text-white top-[400px]  whitespace-pre-wrap z-10">
        Smart Technology & Automation Solutions
        </p>
      </section>

      <section className="relative w-full bg-white py-[101px]">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
              <h2 className="[font-family:'Manrope',Helvetica] font-semibold text-black text-[44.4px] tracking-[0] leading-[53.3px] mb-6">
                Engineering The <br /> Future Of Business <br /> Operations
              </h2>
            </div>
            <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
              <p className="[font-family:'Lato',Helvetica] font-normal text-black text-[19.8px] text-justify tracking-[0] leading-[29.7px]">
                Technology enables growth only when it simplifies execution. At
                NineXDevOps, we develop intelligent digital systems that reduce
                manual work, accelerate innovation, and scale seamlessly with
                your business goals. From AI-driven tools to large enterprise
                applications — we build tech that works today and evolves
                tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full h-[570px]">
        <Image
          className="absolute inset-0 w-full h-full object-cover"
          alt="Background"
          src="https://c.animaapp.com/mja62wx5a0Fegz/img/rectangle-22.svg"
          fill
          unoptimized
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <h2 className="[font-family:'Manrope',Helvetica] font-extrabold text-[#1e1e1e] text-[44.4px] text-center tracking-[0] leading-[53.3px] mb-6 max-w-[638px]">
            Where Innovation Meets <br /> Business Growth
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
          <div className="flex flex-col items-center justify-center mb-12">
          <h2 className="[font-family:'Manrope',Helvetica] font-semibold text-black text-[46.3px] tracking-[0] leading-[55.5px] text-center mb-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Our Services
          </h2>
            <div className="relative w-full h-[3px] max-w-[95px]">
              <Image
                className="w-full h-full"
                alt="Line"
                src="https://c.animaapp.com/mja62wx5a0Fegz/img/line-10.svg"
                width={95}
                height={3}
                unoptimized
              />
            </div>
          </div>
          
          
          <div className="relative overflow-hidden">
            <div className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide">
              {serviceCards.map((card, index) => (
                <Card
                  key={index}
                  className="flex-shrink-0 w-[376px] h-[501px] rounded-[13.69px] overflow-hidden border-0 translate-y-[-1rem] animate-fade-in opacity-0"
                  style={
                    {
                      "--animation-delay": `${400 + index * 100}ms`,
                    } as React.CSSProperties
                  }
                >
                  <CardContent className="relative p-0 h-full">
                    <Image
                      className="absolute inset-0 w-full h-full object-cover"
                      alt={card.title}
                      src={card.image}
                      fill
                      unoptimized
                    />
                    <div className="relative z-10 flex flex-col justify-between h-full p-11">
                      <h3 className="[font-family:'Manrope',Helvetica] whitespace-pre-line font-semibold text-white text-[23.937px] tracking-[0] leading-[normal] max-w-[312px]">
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
          <h2 className="[font-family:'Manrope',Helvetica] font-semibold text-black text-[54.6px] tracking-[0] leading-[65.5px] text-center mb-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            Why Brands Choose Ninexdevops
          </h2>
          <div className="grid grid-cols-1  md:grid-cols-2 gap-8">
            {whyChooseUsCards.map((card, index) => (
              <Card
                key={index}
                className="h-[308px] w-[594px] rounded-[13.69px] overflow-hidden border-0 translate-y-[-1rem] animate-fade-in opacity-0"
                style={
                  {
                    "--animation-delay": `${400 + index * 100}ms`,
                  } as React.CSSProperties
                }
              >
                <CardContent className="relative p-0 h-full">
                  <Image
                    className="absolute inset-0 w-full h-full object-cover"
                    alt={card.title}
                    src={card.image}
                    fill
                    unoptimized
                  />
                  <div className="relative z-10 flex items-start p-[58px]">
                    <h3 className="[font-family:'Manrope',Helvetica] whitespace-pre-line text-[29.937px] text-white font-semibold leading-normal capitalize-[normal] h-[120px] max-w-[411px]">
                      {card.title}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
