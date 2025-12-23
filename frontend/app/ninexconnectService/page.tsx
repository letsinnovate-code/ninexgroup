"use client";

import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import Recognitions from "@/components/sections/Recognitions";
import { useState } from "react";
import Image from "next/image";

const capabilities = [
  {
    icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.5938 29.75H5.03125C4.12442 29.75 3.39062 30.4838 3.39062 31.3906V52.7188C3.39062 53.6256 4.12442 54.3594 5.03125 54.3594H11.5938C12.5006 54.3594 13.2344 53.6256 13.2344 52.7188V31.3906C13.2344 30.4838 12.5006 29.75 11.5938 29.75ZM24.7188 39.5938H18.1562C17.2494 39.5938 16.5156 40.3275 16.5156 41.2344V52.7188C16.5156 53.6256 17.2494 54.3594 18.1562 54.3594H24.7188C25.6256 54.3594 26.3594 53.6256 26.3594 52.7188V41.2344C26.3594 40.3275 25.6256 39.5938 24.7188 39.5938ZM37.8438 29.75H31.2812C30.3744 29.75 29.6406 30.4838 29.6406 31.3906V52.7188C29.6406 53.6256 30.3744 54.3594 31.2812 54.3594H37.8438C38.7506 54.3594 39.4844 53.6256 39.4844 52.7188V31.3906C39.4844 30.4838 38.7506 29.75 37.8438 29.75ZM50.9688 16.625H44.4062C43.4994 16.625 42.7656 17.3588 42.7656 18.2656V52.7188C42.7656 53.6256 43.4994 54.3594 44.4062 54.3594H50.9688C51.8756 54.3594 52.6094 53.6256 52.6094 52.7188V18.2656C52.6094 17.3588 51.8756 16.625 50.9688 16.625Z" fill="url(#paint0_linear_cap1)"/>
        <path d="M2.90992 22.488L8.17622 17.2217L20.1556 32.1973C20.4585 32.5737 20.9118 32.7997 21.3941 32.8125H21.4374C21.9052 32.8125 22.3522 32.6122 22.663 32.2614L46.0469 5.9547V8.20312C46.0469 9.10995 46.7807 9.84375 47.6875 9.84375C48.5943 9.84375 49.3281 9.10995 49.3281 8.20312C49.3272 7.5273 49.3306 10.6515 49.3185 1.59316C49.2809 0.272672 48.1947 0.148422 47.6875 0H41.125C40.2182 0 39.4844 0.733797 39.4844 1.64062C39.4844 2.54745 40.2182 3.28125 41.125 3.28125H44.0349L21.5032 28.6276L9.59427 13.7402C9.30267 13.3766 8.86845 13.1539 8.40383 13.1282C7.95036 13.1009 7.48256 13.274 7.15258 13.6056L0.590078 20.1681C-0.05075 20.8089 -0.05075 21.8472 0.590078 22.488C1.23091 23.1289 2.26909 23.129 2.90992 22.488Z" fill="url(#paint1_linear_cap1)"/>
        <defs>
          <linearGradient id="paint0_linear_cap1" x1="3.39062" y1="35.4922" x2="52.6094" y2="35.4922" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint1_linear_cap1" x1="0" y1="28" x2="54.3594" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
        </defs>
      </svg>

   

    ),
    title: "Business Intelligence & Decision Analytics",
    description: "We turn raw operational and financial data into strategic insights that improve productivity, customer experience, and profitability.",
    border: "border-[#EDEDED]"
  },
  {
    icon: (
      <svg width="62" height="62" viewBox="0 0 62 62" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.8613 27.8999H51.2391L58.6543 20.4847C58.1537 18.9402 57.5131 17.4446 56.7405 16.0166L44.8613 27.8999Z" fill="url(#paint0_linear_cap2)"/>
        <path d="M59.6574 27.561C59.7555 27.458 59.8308 27.3354 59.8784 27.2014C59.9259 27.0673 59.9446 26.9247 59.9333 26.7829C59.8191 25.4318 59.605 24.091 59.2927 22.7715L54.1611 27.8999H58.8845C59.0299 27.9006 59.1738 27.8708 59.3069 27.8124C59.44 27.754 59.5595 27.6684 59.6574 27.561Z" fill="url(#paint1_linear_cap2)"/>
        <path d="M35.561 27.8999H41.9388L55.649 14.1897C54.8229 12.9172 53.8895 11.7176 52.859 10.604L35.561 27.8999Z" fill="url(#paint2_linear_cap2)"/>
        <path d="M34.0996 20.0612V26.439L51.3955 9.14303C50.282 8.1126 49.0824 7.17921 47.8099 6.35303L34.0996 20.0612Z" fill="url(#paint3_linear_cap2)"/>
        <path d="M35.133 2.06641C34.8742 2.0667 34.6253 2.16532 34.4365 2.34231C34.3295 2.44046 34.2442 2.55996 34.1862 2.69309C34.1282 2.82621 34.0987 2.97002 34.0996 3.11524V7.83861L39.2281 2.71017C37.9087 2.39684 36.5679 2.18166 35.2167 2.06641C35.1898 2.06641 35.1619 2.06641 35.133 2.06641Z" fill="url(#paint4_linear_cap2)"/>
        <path d="M34.0996 10.7609V17.1386L45.9829 5.25944C44.5562 4.4871 43.062 3.84654 41.5189 3.3457L34.0996 10.7609Z" fill="url(#paint5_linear_cap2)"/>
        <path d="M2.12035 34.7811C2.54977 41.5626 5.53288 47.9295 10.4689 52.5995C15.4049 57.2695 21.9271 59.8957 28.722 59.9491C35.5168 60.0026 42.0796 57.4793 47.0884 52.8876C52.0973 48.2958 55.1802 41.9766 55.7162 35.2027C55.7271 35.0636 55.7088 34.9237 55.6626 34.7921C55.6163 34.6604 55.5431 34.5398 55.4476 34.4381C55.3501 34.3309 55.2312 34.2455 55.0986 34.1873C54.966 34.1291 54.8226 34.0994 54.6777 34.1002H33.0666C31.6968 34.0985 30.3836 33.5537 29.415 32.5851C28.4465 31.6165 27.9016 30.3033 27.8999 28.9335V7.32236C27.9007 7.17753 27.871 7.03415 27.8128 6.90153C27.7546 6.7689 27.6692 6.65 27.562 6.55253C27.3765 6.37822 27.1315 6.28105 26.8769 6.28076C26.8501 6.28076 26.8242 6.28076 26.7974 6.28076C19.7798 6.87514 13.2722 10.1876 8.66217 15.5119C4.05219 20.8361 1.70471 27.7507 2.12035 34.7811Z" fill="url(#paint6_linear_cap2)"/>
        <defs>
          <linearGradient id="paint0_linear_cap2" x1="44.8613" y1="21.9583" x2="58.6543" y2="21.9583" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint1_linear_cap2" x1="54.1611" y1="25.3357" x2="59.9365" y2="25.3357" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint2_linear_cap2" x1="35.561" y1="19.252" x2="55.649" y2="19.252" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint3_linear_cap2" x1="34.0996" y1="16.396" x2="51.3955" y2="16.396" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint4_linear_cap2" x1="34.0996" y1="4.95251" x2="39.2281" y2="4.95251" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint5_linear_cap2" x1="34.0996" y1="10.2422" x2="45.9829" y2="10.2422" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
          <linearGradient id="paint6_linear_cap2" x1="2.07324" y1="33.1153" x2="55.7193" y2="33.1153" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12D4FF"/>
            <stop offset="1" stopColor="#18F93A"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Performance Dashboards & Real-Time Reporting",
    description: "Custom dashboards for sales, marketing, customer support, finance, and operations—accessible anytime on any device.",
    border: "rounded-b-[4px] border border-[#12D4FF] bg-white"
  },
  {
    icon: (
      <svg width="62" height="62" viewBox="0 0 62 62" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.6574 13.8264L20.3775 5.10695C22.8098 5.36215 25.2464 4.66435 27.1749 3.16025C28.2391 1.87516 29.9332 1.29409 31.5621 1.65548C32.4204 1.87944 33.1107 2.51611 33.4032 3.35348C33.5372 4.11774 33.9996 4.78481 34.6682 5.17851C36.0901 5.71442 37.6745 5.6067 39.0107 4.88328C39.6602 4.65975 40.8769 4.23736 41.0361 4.44132C40.8612 7.84963 39.9043 11.172 38.2393 14.1511C36.0384 14.8277 33.7512 15.1824 31.4487 15.2043L31.4458 15.2036C28.7922 15.1698 26.1617 14.7047 23.6574 13.8264ZM52.6932 48.8338C52.113 53.7571 48.5074 57.7878 43.6789 58.9108C35.3509 60.9628 26.6494 60.9628 18.3214 58.9108C13.4929 57.7878 9.8873 53.7571 9.30709 48.8338C7.8047 32.1609 19.5307 20.2151 22.6454 17.3569C25.4675 18.3152 28.4231 18.8223 31.4032 18.8592H31.4399C34.2001 18.837 36.9416 18.4048 39.5748 17.5767C42.9827 20.7282 54.159 32.4539 52.6932 48.8338ZM31.7697 36.9246C31.6964 36.9246 31.6597 36.8879 31.5863 36.8879C28.9479 35.5688 29.1678 34.8359 29.3876 34.1763C29.6898 33.343 30.48 32.7869 31.3664 32.7838H31.403C32.2783 32.7426 33.0851 33.256 33.4184 34.0664C33.7997 35.0007 34.8594 35.4572 35.8003 35.0924C36.7383 34.7251 37.2009 33.6669 36.8336 32.7289C36.8312 32.7227 36.8288 32.7166 36.8263 32.7106C36.1992 31.1045 34.8569 29.8842 33.1984 29.4126V27.9835C33.1955 26.9728 32.3769 26.1542 31.3662 26.1513C30.3642 26.1415 29.5439 26.9457 29.534 27.9477C29.5339 27.9597 29.5339 27.9716 29.534 27.9835V29.4493C27.8271 30.0089 26.4832 31.3392 25.9063 33.0404C24.4406 37.4742 28.7279 39.5629 30.1203 40.2225C30.1936 40.2592 30.2303 40.2958 30.3035 40.2958C32.9785 41.615 33.6015 42.2379 33.345 43.3372C33.1618 44.1067 32.209 44.4365 31.4395 44.5098H31.183C30.0753 44.6152 29.0105 44.0541 28.4714 43.0807C28.0749 42.1445 26.9946 41.707 26.0585 42.1034C25.139 42.4927 24.6975 43.5441 25.0635 44.4732C25.8626 46.3266 27.5447 47.6502 29.534 47.991V48.7238C29.5241 49.7259 30.3284 50.5462 31.3304 50.556C31.3424 50.5562 31.3543 50.5562 31.3662 50.556C32.3769 50.5532 33.1955 49.7346 33.1984 48.7238V47.8444C35.0081 47.4129 36.4318 46.0174 36.8994 44.2167C37.9259 39.9294 34.0782 38.0605 31.7697 36.9246Z" fill="url(#paint0_linear_cap3)"/>
        <defs>
          <linearGradient id="paint0_linear_cap3" x1="30.9999" y1="1.5498" x2="30.9999" y2="60.4498" gradientUnits="userSpaceOnUse">
            <stop stopColor="#18F93A"/>
            <stop offset="1" stopColor="#12D4FF"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Predictive & Advanced Analytics",
    description: "AI/ML-powered models that forecast demand, detect risks, predict churn, and optimize resource allocation.",
    border: "border-[#EDEDED]"
  }
];
const impacts = [
  {
    title: "Growth",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "Efficiency and Savings",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "Agility and Time to Market",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    title: "Experience",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

export default function NineXConnectServicePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  return (
    <div className="bg-[#f6f6f6] relative w-full" style={{ minHeight: "5485px" }}>
      <Navigation />
    <section className="relative h-[calc(100vh-80px)] bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://api.builder.io/api/v1/image/assets/TEMP/0c79236752cbbc48638a5ac95de56b3a0e03f5d2?width=2880"
          alt="Hero Background"
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="absolute top-[calc(50%-278px)] right-0 w-1/2 h-full flex items-center justify-center">
        <svg
          className="w-[746px] h-[569px]"
          viewBox="0 0 746 569"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M176.998 0H0.00146484L263.438 259.321C280.561 273.823 282.83 283.311 263.438 304.599L4.11767 563.92L188.231 564.036L378.692 374.574C454.43 308.715 419.854 226.391 378.692 193.461L176.998 0Z"
            fill="url(#paint0_linear)"
          />
          <path
            d="M745.036 0H568.04L415.74 156.416C412.531 159.631 412.324 161.433 415.74 164.648C498.064 214.042 573.528 171.508 600.969 144.067L745.036 0Z"
            fill="url(#paint1_linear)"
          />
          <path
            d="M740.92 561.937H563.923L411.624 405.521C407.31 401.176 408.494 399.684 411.624 397.289C493.948 347.895 569.411 390.429 596.853 417.87L740.92 561.937Z"
            fill="url(#paint2_linear)"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="211.726"
              y1="0"
              x2="211.726"
              y2="564.036"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#12D4FF" />
              <stop offset="1" stopColor="#19FA33" />
            </linearGradient>
            <linearGradient
              id="paint1_linear"
              x1="579.146"
              y1="0"
              x2="579.146"
              y2="187.363"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#12D4FF" />
              <stop offset="1" stopColor="#19FA33" />
            </linearGradient>
            <linearGradient
              id="paint2_linear"
              x1="574.867"
              y1="561.937"
              x2="574.867"
              y2="374.574"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#12D4FF" />
              <stop offset="1" stopColor="#19FA33" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute top-[calc(50%-278px)] right-0 w-3/4 h-full flex items-center justify-end pr-8 md:pr-32">
        <Image
          src="https://api.builder.io/api/v1/image/assets/TEMP/8439a0cb4f19e235364b769af18b015453510ae5?width=2160"
          alt="Support Agent"
          width={2160}
          height={556}
          className="w-auto h-[556px] object-contain"
          unoptimized
        />
      </div>

      <div className="relative px-8 md:px-[135px] py-24 md:py-32 z-10">
        <div className="max-w-[482px]">
          <h1 className="text-white font-manrope text-4xl md:text-[44px] font-semibold leading-tight mb-8 capitalize">
            IT Helpdesk & Tech Support
          </h1>
          <p className="text-white font-lato text-lg md:text-xl leading-[150%] text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-[linear-gradient(100deg,#12D4FE_0.4%,#18F937_99.6%)] h-screen px-8 md:px-[131px] py-16 md:py-24">
      <div className="max-w-[1178px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="https://api.builder.io/api/v1/image/assets/TEMP/349b81f595bf2e36e4ec141a0b7b655c5e66ed78?width=952"
            alt="Data Analytics Dashboard"
            width={952}
            height={600}
            className="w-full h-auto rounded-lg"
            unoptimized
          />
        </div>

        <div>
          <h2 className="text-white font-manrope text-4xl md:text-[44px] font-extrabold leading-[120%] mb-6 capitalize">
            Data That Drives Decisions
          </h2>
          <p className="text-white font-lato text-lg md:text-xl leading-[150%]">
            Our analytics uncover meaningful trends across your marketing, sales, and customer journeys. With real-time dashboards and performance tracking, you get the visibility needed to make smarter, faster business decisions.
          </p>
        </div>
      </div>
    </section>

    <section className="bg-[#F6F6F6] px-8 md:px-[131px] py-16 md:py-24">
      <div className="text-center mb-16">
        <h2 className="text-black font-manrope text-4xl md:text-[46px] font-semibold leading-[120%] mb-6 capitalize">
          Our Capabilities
        </h2>
        <p className="text-black font-lato text-lg md:text-xl leading-[150%] max-w-[787px] mx-auto">
          We transform scattered business data into clear, actionable insights. From real-time performance dashboards to predictive forecasting, our analytics systems help you make faster, smarter, and revenue-focused decisions.
        </p>
      </div>

      <div className="relative  grid grid-cols-1 md:grid-cols-3 pt-[150px] gap-8 max-w-[1300px] mx-auto mb-12">
        {capabilities.map((capability, index) => (
          <div
            key={index}
            className={`bg-white border ${capability.border}  rounded-b flex flex-col items-center p-8 hover:shadow-lg transition-shadow`}
          >
            <div className="w-[187px] h-[92px]  bg-[#484848] absolute top-[58px] rounded-tl-full rounded-tr-full  flex pt-6 justify-center">
              {capability.icon}
            </div>
            <h3 className="text-[#585858] font-manrope text-xl font-bold leading-[134%] text-center mb-6 capitalize max-w-[285px]">
              {capability.title}
            </h3>
            <p className="text-[#585858] font-lato text-xl leading-[150%] text-center mb-8 flex-grow max-w-[316px]">
              {capability.description}
            </p>
            <button className="bg-[linear-gradient(100deg,#12D4FE_0.4%,#18F937_99.6%)] text-white font-lato text-[17px] font-bold px-12 py-3 rounded hover:opacity-90 transition-opacity">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-[#F6F6F6] px-8 md:px-[131px] py-16 md:py-24">
      <div className="text-center mb-16">
        <h2 className="text-black font-manrope text-4xl md:text-[46px] font-semibold leading-[120%] mb-6 capitalize">
          Impact We Create
        </h2>
        <p className="text-black font-lato text-lg md:text-xl leading-[150%] max-w-[787px] mx-auto">
          We transform scattered business data into clear, actionable insights. From real-time performance dashboards to predictive forecasting, our analytics systems help you make faster, smarter, and revenue-focused decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1300px] mx-auto items-start">
        <div className="space-y-6">
          {impacts.map((impact, index) => (
            <div key={index} className="bg-white rounded-sm p-8 border-t-[6px] border-[#DFDFDF]">
              <h3 className="text-black font-manrope text-[21px] font-bold leading-[120%] mb-4 capitalize">
                {impact.title}
              </h3>
              <p className="text-black font-lato text-[17px] leading-[121%]">
                {impact.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center">
          <Image
            src="https://api.builder.io/api/v1/image/assets/TEMP/aea039848d400079451e55a91ee5025564d6277c?width=1080"
            alt="Team working"
            width={1080}
            height={600}
            className="w-full max-w-[540px] h-auto rounded-xl"
            unoptimized
          />
        </div>
      </div>
    </section>


<Recognitions />



    <section className="bg-white px-8 md:px-[131px] py-16 md:py-24">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1  lg:grid-cols-2 gap-16">
        <div className="p-32">
          <h2 className="text-[#626262] font-manrope text-4xl md:text-[46px] font-semibold leading-[120%] mb-8 capitalize">
            Get In Touch
          </h2>
          <p className="text-[#626262] font-lato text-lg md:text-xl leading-[150%] max-w-[345px]">
            Need more information?   We will take approximately 3-5 working days to respond to your enquiry.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-[#969696] focus:outline-none focus:border-brand-cyan"
              />
              <span className="absolute left-16 top-4 text-[#EB5757] font-montserrat text-lg">*</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-[#969696] focus:outline-none focus:border-brand-cyan"
              />
              <span className="absolute left-16 top-4 text-[#EB5757] font-montserrat text-lg">*</span>
            </div>
            <div className="relative">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-[#969696] focus:outline-none focus:border-brand-cyan"
              />
              <span className="absolute left-20 top-4 text-[#EB5757] font-montserrat text-lg">*</span>
            </div>
          </div>

          <div>
            <div className="relative">
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="Website"
                className="w-full px-6 py-4 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-[#969696] focus:outline-none focus:border-brand-cyan"
              />
              <span className="absolute left-[88px] top-4 text-[#EB5757] font-montserrat text-lg">*</span>
            </div>
          </div>

          <div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows={6}
              className="w-full px-6 py-5 border border-[#D8D8D8] rounded-lg font-manrope text-sm text-[#969696] focus:outline-none focus:border-brand-cyan resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[linear-gradient(100deg,#12D4FE_0.4%,#18F937_99.6%)] text-white font-manrope text-base font-bold py-5 rounded-md hover:opacity-90 transition-opacity"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
    <Footer />
    </div>
  );

  

}
