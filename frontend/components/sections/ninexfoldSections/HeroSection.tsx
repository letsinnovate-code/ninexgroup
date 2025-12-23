export default function HeroSection() {
  const highlights = [
    { label: "20+", sublabel: "Industries", gradient: "linear-gradient(98.44deg, #12D4FF 9.71%, #1959FA 90.29%)" },
    { label: "22 M+", sublabel: "Group Turnover", gradient: "linear-gradient(90deg, #5C3BFE 0%, #9B5CFF 100%)" },
    { label: "1250+", sublabel: "Project Complete", gradient: "linear-gradient(90deg, #4F46E5 0%, #3B82F6 100%)" },
  ];

  return (
    <section
      className="relative bg-[#000C2B] text-white overflow-hidden"
      style={{ minHeight: "calc(100vh - 80px)" }} // 80px ≈ Navigation height (h-20)
    >
      {/* Background image with Figma gradients */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/ninexfoldImages/hero.png')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(269.43deg, rgba(0, 0, 0, 0) 14.57%, rgba(0, 0, 0, 0.7) 88.42%) ",
        opacity: 0.6,
        }}
      />

      {/* Content aligned to Figma layout */}
      <div className="container relative min-h-[724px] flex items-center">
        <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between w-full gap-10">
          {/* Left: Headline + copy + buttons */}
          <div className="max-w-[562px] space-y-6">
            <h1 className="text-white font-manrope text-[54.567px] font-semibold leading-[120%] capitalize">
              Business Growth. <span className="text-primary">Simplified.</span> Scaled.
            </h1>
            <p className="text-[18px] leading-[1.67] text-white/80 max-w-[550px]">
              We power branding, technology, operations &amp; global scaling so you can focus on growth.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#quote"
                className="gradient-btn text-white text-sm font-semibold px-8 py-[17px] rounded-[6px] inline-flex items-center justify-center"
              >
                Get Started
              </a>
              <a
                href="#contact"
                className="border border-white/80 text-white text-sm font-semibold px-8 py-[17px] rounded-[6px] hover:bg-white/10 transition-colors"
              >
                Talk to an Expert
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

