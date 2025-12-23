"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/layout/Navigation";

export default function NinexScaleServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section className="relative h-[500px] md:h-[calc(100vh-89px)] overflow-hidden">
        <Image
          src="https://api.builder.io/api/v1/image/assets/TEMP/d4dadc3bf01310be5b3121c3d5791e790c6e9aed?width=2880"
          alt="Manufacturing hero background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 to-purple-600/40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <h1 className="text-white font-manrope text-4xl md:text-[44px] font-semibold capitalize mb-8">
            Manufacturing
          </h1>
          <p className="text-white font-lato text-lg md:text-xl max-w-[677px] leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-[#2F2F2F] font-manrope text-3xl md:text-[44px] font-extrabold leading-tight capitalize mb-6">
              Data That Drives Decisions
            </h2>
            <p className="text-[#2F2F2F] font-lato text-lg md:text-xl leading-relaxed">
              Our analytics uncover meaningful trends across your marketing, sales, and customer journeys. With real-time dashboards and performance tracking, you get the visibility needed to make smarter, faster business decisions.
            </p>
          </div>
          <div className="flex justify-center">
            <Image
              src="https://api.builder.io/api/v1/image/assets/TEMP/e5ccb211730eb4d2114e7b9de4cd4deba45cab1c?width=1530"
              alt="Data analytics visualization"
              width={1530}
              height={800}
              className="w-full max-w-[765px] h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-black font-manrope text-3xl md:text-[46px] font-semibold text-center capitalize mb-6">
            Our Capabilities
          </h2>
          <p className="text-black font-lato text-lg md:text-xl text-center max-w-[787px] mx-auto leading-relaxed mb-16">
            We transform scattered business data into clear, actionable insights. From real-time performance dashboards to predictive forecasting, our analytics systems help you make faster, smarter, and revenue-focused decisions.
          </p>

          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="absolute left-0 bottom-0 w-[71px] h-[66px] pointer-events-none hidden lg:block">
              <svg width="75" height="70" viewBox="0 0 75 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M75 66L4 66L4.00001 -5.40235e-06" stroke="#9102F4" strokeWidth="8" />
              </svg>
            </div>

            <div className="bg-white rounded-b border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="p-8">
                <h3 className="text-[#585858] font-manrope text-xl font-bold text-center capitalize mb-6 leading-snug">
                  Business Intelligence & Decision Analytics
                </h3>
                <p className="text-[#585858] font-lato text-lg md:text-xl text-center leading-relaxed mb-8">
                  We turn raw operational and financial data into strategic insights that improve productivity, customer experience, and profitability.
                </p>
                <div className="flex justify-center">
                  <button className="bg-gradient-to-r from-[#9102F4] to-[#00D9FF] text-white px-8 py-2.5 rounded font-lato text-[17px] font-bold hover:opacity-90 transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-b border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="p-8">
                <h3 className="text-[#585858] font-manrope text-xl font-bold text-center capitalize mb-6 leading-snug">
                  Performance Dashboards & Real-Time Reporting
                </h3>
                <p className="text-[#585858] font-lato text-lg md:text-xl text-center leading-relaxed mb-8">
                  Custom dashboards for sales, marketing, customer support, finance, and operations—accessible anytime on any device.
                </p>
                <div className="flex justify-center">
                  <button className="bg-gradient-to-r from-[#9102F4] to-[#00D9FF] text-white px-8 py-2.5 rounded font-lato text-[17px] font-bold hover:opacity-90 transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-b border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="p-8">
                <h3 className="text-[#585858] font-manrope text-xl font-bold text-center capitalize mb-6 leading-snug">
                  Predictive & Advanced Analytics
                </h3>
                <p className="text-[#585858] font-lato text-lg md:text-xl text-center leading-relaxed mb-8">
                  AI/ML-powered models that forecast demand, detect risks, predict churn, and optimize resource allocation.
                </p>
                <div className="flex justify-center">
                  <button className="bg-gradient-to-r from-[#9102F4] to-[#00D9FF] text-white px-8 py-2.5 rounded font-lato text-[17px] font-bold hover:opacity-90 transition">
                    Learn More
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute left-[430px] bottom-0 w-[71px] h-[66px] pointer-events-none hidden lg:block">
              <svg width="75" height="70" viewBox="0 0 75 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M75 66L4 66L4.00001 -5.40235e-06" stroke="#9102F4" strokeWidth="8" />
              </svg>
            </div>

            <div className="absolute right-[340px] bottom-0 w-[71px] h-[66px] pointer-events-none hidden lg:block">
              <svg width="75" height="70" viewBox="0 0 75 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M75 66L4 66L4.00001 -5.40235e-06" stroke="#9102F4" strokeWidth="8" />
              </svg>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button className="p-3 rounded hover:bg-gray-100 transition" aria-label="Previous">
              <svg width="21" height="38" viewBox="0 0 21 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.5854 2L2.2836 18.7286C1.89806 19.1242 1.90635 19.7575 2.30212 20.1429L18.5854 36" stroke="#D9D9D9" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </button>
            <button className="p-3 rounded hover:bg-gray-100 transition" aria-label="Next">
              <svg width="21" height="38" viewBox="0 0 21 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L18.3018 18.7286C18.6874 19.1242 18.6791 19.7575 18.2833 20.1429L2 36" stroke="#434343" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-gray-50">
        <div className="max-w-7xl  mx-auto">
          <h2 className="text-black font-manrope text-3xl md:text-[46px] font-semibold text-center capitalize mb-6">
            Impact We Create
          </h2>
          <p className="text-black font-lato text-lg md:text-xl text-center max-w-[810px] mx-auto leading-relaxed mb-16">
            We transform scattered business data into clear, actionable insights. From real-time performance dashboards to predictive forecasting, our analytics systems help you make faster, smarter, and revenue-focused decisions.
          </p>

          <div className="grid pt-20 md:grid-cols-2 gap-16">
            <div className=" bg-white relative rounded p-8 md:p-12 text-black">
              <div className="flex items-start mb-4">
                
                <div style={{
                  backgroundColor: "#9102F4", width: "243px",
                  height: "48px",
                  
                  borderRadius: "51.5px 51.5px 0 0 "
                }} className="font-manrope absolute top-[-48px] left-0 text-2xl bg-[#9102F4] text-center font-bold capitalize w-full h-full flex items-center justify-center">
                  <span className="text-white">Growth</span>
                </div>
              </div>
              <p className="font-lato text-lg md:text-xl leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="bg-white relative rounded  p-8 md:p-12 text-black">
            <div className="flex items-start mb-4">
                
                <div style={{
                  backgroundColor: "#9102F4", width: "243px",
                  height: "48px",
                  
                  borderRadius: "51.5px 51.5px 0 0 "
                }} className="font-manrope absolute top-[-48px] left-0 text-2xl bg-[#9102F4] text-center font-bold capitalize w-full h-full flex items-center justify-center">
                  <span className="text-white">Market</span>
                </div>
              </div>
              <p className="font-lato text-lg md:text-xl leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className=" bg-white relative rounded p-8 md:p-12 text-black">
            <div className="flex items-start mb-4">
                
                <div style={{
                  backgroundColor: "#9102F4", width: "243px",
                  height: "48px",
                  
                  borderRadius: "51.5px 51.5px 0 0 "
                }} className="font-manrope absolute top-[-48px] left-0 text-2xl bg-[#9102F4] text-center font-bold capitalize w-full h-full flex items-center justify-center">
                  <span className="text-white">Efficiency</span>
                </div>
              </div>
              <p className="font-lato text-lg md:text-xl leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="bg-white relative rounded p-8 md:p-12 text-black">
            <div className="flex items-start mb-4">
                
                <div style={{
                  backgroundColor: "#9102F4", width: "243px",
                  height: "48px",
                  
                  borderRadius: "51.5px 51.5px 0 0 "
                }} className="font-manrope absolute top-[-46px] left-0 text-2xl bg-[#9102F4] text-center font-bold capitalize w-full h-full flex items-center justify-center">
                  <span className="text-white">Experience</span>
                </div>
              </div>
              <p className="font-lato text-lg md:text-xl leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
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

      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="p-32">
            <h2 className="text-[#626262] font-manrope text-3xl md:text-[46px] font-semibold capitalize mb-6">
              Get In Touch
            </h2>
            <p className="text-[#626262] font-lato text-lg md:text-xl leading-relaxed">
              Need more information? We will take approximately 3-5 working days to respond to your enquiry.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-gray-900 placeholder:text-[#969696] focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#EB5757] font-montserrat text-lg">*</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-gray-900 placeholder:text-[#969696] focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#EB5757] font-montserrat text-lg">*</span>
              </div>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="Phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-gray-900 placeholder:text-[#969696] focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#EB5757] font-montserrat text-lg">*</span>
              </div>
            </div>

            <div>
              <div className="relative">
                <input
                  type="url"
                  placeholder="Website"
                  required
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-gray-900 placeholder:text-[#969696] focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#EB5757] font-montserrat text-lg">*</span>
              </div>
            </div>

            <div>
              <textarea
                placeholder="Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-5 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-gray-900 placeholder:text-[#969696] focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#9102F4] to-[#00D9FF] text-white py-5 rounded-md font-manrope text-base font-bold hover:opacity-90 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#0f0820] text-white py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <Image
                src="https://api.builder.io/api/v1/image/assets/TEMP/99c2074013bf2fce47f1faa98ce55694b9c3f89e?width=490"
                alt="NineX Group Logo"
                width={490}
                height={28}
                className="h-7 w-auto mb-6"
              />
              <p className="text-white font-be-vietnam text-base font-light leading-relaxed">
                Stay updated with our latest cleaning tips, service updates, and helpful articles on maintaining a spotless home.
              </p>
            </div>

            <div>
              <h3 className="text-white font-be-vietnam text-xl font-bold capitalize mb-9">Who we are</h3>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Purpose Led</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Performance Driven</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Future Ready</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Leadership</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Our History</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-be-vietnam text-xl font-bold capitalize mb-9">what we do</h3>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Industries</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Our Brands</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Global Presence</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-be-vietnam text-xl font-bold capitalize mb-9">Careers</h3>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Find A Job</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Leadership Programs</Link></li>
                <li><Link href="#" className="text-white font-be-vietnam text-base font-medium hover:text-gray-300 transition">Tech Opportunities</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-white font-be-vietnam text-base text-center md:text-left">
                Terms of use     |     Disclaimer     |     Privacy Policy     |     Sitemap     |     Contact Us
              </p>
              <p className="text-white font-be-vietnam text-base text-center">
                © 2025 NinexGroup — All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

