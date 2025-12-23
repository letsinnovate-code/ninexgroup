"use client";

export default function DataValue() {
  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 md:px-8 bg-[#F5F5F5]">
      <div className="container max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left Column - Heading */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A0A0A] leading-tight">
              Data That Drives Decisions
            </h2>
          </div>

          {/* Right Column - Content */}
          <div>
            <p className="text-base md:text-lg text-[#6B7280] leading-relaxed">
              Our analytics uncover meaningful trends across your marketing, sales, and customer journeys. With real-time dashboards and performance tracking, you get the visibility needed to make smarter, faster business decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

