"use client";

export default function Stats() {
  const stats = [
    { value: "+10", label: "AWARDS" },
    { value: "+190", label: "CASE STUDIES" },
    { value: "+2,781", label: "CUSTOMERS" },
    { value: "4", label: "OFFICES" },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 bg-[#ECF9FB]">
      <div className="container max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A0A0A] mb-2 sm:mb-3 leading-none">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm md:text-base font-medium text-[#6B7280] uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


