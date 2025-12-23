"use client";

export default function InnovationCTA() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-[135px]">
      {/* Background image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-white" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: "url('/images/brand.png')",
          }}
        />
      </div>
      
      {/* Content */}
      <div className="max-w-[1440px] mx-auto text-center relative z-10">
        <h2 
          className="text-[#1e1e1e] mx-auto mb-6"
          style={{
            fontSize: "clamp(28px, 4vw, 44.397px)",
            lineHeight: "clamp(34px, 5vw, 53.3px)",
            fontWeight: 800,
            fontFamily: "'Manrope-ExtraBold', Helvetica",
            maxWidth: "661px",
          }}
        >
          Where Innovation Meets Business Growth
        </h2>
        <p 
          className="text-[#1e1e1e] text-center mx-auto mb-10 md:mb-12"
          style={{
            fontSize: "clamp(16px, 2vw, 19.775px)",
            lineHeight: "clamp(24px, 3vw, 29.662px)",
            fontWeight: 400,
            fontFamily: "'Lato-Regular', Helvetica",
            maxWidth: "646px",
          }}
        >
          We combine technology, branding, automation & operations to accelerate revenue and build sustainable global enterprises.
        </p>
        <a
          href="#"
          className="inline-flex items-center justify-center text-white font-semibold transition-all duration-300 hover:opacity-90"
          style={{
            minWidth: "200px",
            background: "linear-gradient(98deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)",
            padding: "17px 32px",
            borderRadius: "6px",
            fontSize: "clamp(14px, 1.5vw, 16px)",
            fontFamily: "'Be_Vietnam_Pro-SemiBold', Helvetica",
          }}
        >
          Learn More
        </a>
      </div>
    </section>
  );
}

