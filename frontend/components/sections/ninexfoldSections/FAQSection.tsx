"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "How Is NinexGroup Different From A Normal Agency Or Outsourcing Company?",
    answer:
      "Unlike traditional agencies that offer only one service, NinexGroup delivers strategy + execution + long-term operations under one roof. We don't just deliver a project — we become your extended business team.",
  },
  {
    question: "Do You Work With Startups Or Only Large Companies?",
    answer: "We work with businesses of all sizes, from startups to large enterprises.",
  },
  {
    question: "What Does NinexGroup Do?",
    answer: "We provide comprehensive business solutions including branding, technology, operations, and scaling services.",
  },
  {
    question: "Which Industries Do You Serve?",
    answer: "We serve 20+ industries including Automotive, Financial Services, Technology, Hospitality, Logistics, Real Estate, Renewable Energy, and more.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-[115px] bg-white">
      <div className="container max-w-[1209px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
        <h2 className="font-['Manrope',sans-serif] text-[40px] md:text-[55px] font-semibold leading-[1.2] text-black text-center uppercase mb-12">
          FAQs
        </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <div key={idx} className="overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className={`w-full flex items-center justify-between text-left transition-colors ${
                  openIndex === idx
                    ? "bg-gradient-to-r from-[#12D4FF] to-[#1959FA] border-transparent"
                  : "bg-[#eef8fa] border-transparent"
                } ${idx === faqs.length - 1 && openIndex !== idx ? "border border-[#12D4FF]" : ""}`}
                style={{
                  padding: "24px 32px",
                  background: openIndex === idx 
                    ? "linear-gradient(90deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)"
                    : undefined,
                  borderRadius: idx === 0 ? "17px 17px 0 0" : idx === faqs.length - 1 && openIndex !== idx ? "0 0 17px 17px" : "0",
                  height: "69px",
                }}
              >
                <span 
                  className="pr-4"
                  style={{
                    fontSize: "21.351px",
                    lineHeight: "25.6px",
                    fontWeight: 600,
                    fontFamily: "'Manrope-SemiBold', Helvetica",
                    flex: "1",
                  }}
                >
                  {faq.question}
                </span>
               
                 
                {openIndex === idx ? (
                  <ChevronUp className="w-6 h-6 md:w-8 md:h-8 text-white flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 md:w-8 md:h-8 text-[#1959FA] flex-shrink-0" />
                )}
              </button>
              {openIndex === idx && (
                <div 
                  className="text-black"
                  style={{
                    background: "#eef8fa",
                    padding: "24px 32px",
                    fontSize: "18.897px",
                    lineHeight: "27px",
                    fontWeight: 400,
                    fontFamily: "'Lato-Regular', Helvetica",
                    minHeight: "181px",
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

