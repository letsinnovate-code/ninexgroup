"use client";

export default function NinexFoldImpact() {
  const impacts = [
    {
      icon: "📈",
      title: "Growth",
      description: "Accelerated brand awareness and market share through strategic positioning and data-driven marketing campaigns.",
    },
    {
      icon: "⚡",
      title: "Agility and Time to Market",
      description: "Faster brand launches and campaign rollouts with streamlined processes and automated workflows.",
    },
    {
      icon: "💰",
      title: "Efficiency and Savings",
      description: "Optimized marketing spend with higher conversion rates and reduced customer acquisition costs.",
    },
    {
      icon: "🎯",
      title: "Experience",
      description: "Consistent, memorable brand experiences across all touchpoints that build lasting customer relationships.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-[115px] bg-[#F9FAFB]">
      <div className="container max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-black capitalize mb-4"
            style={{
              fontSize: "clamp(36px, 5vw, 54.567px)",
              lineHeight: "clamp(43px, 6vw, 65.5px)",
              fontWeight: 600,
              fontFamily: "'Manrope-SemiBold', Helvetica",
            }}
          >
            Impact We Create
          </h2>
          <p
            className="text-[#6B7280] max-w-3xl mx-auto"
            style={{
              fontSize: "clamp(16px, 2vw, 19.775px)",
              lineHeight: "clamp(24px, 3vw, 29.662px)",
              fontWeight: 400,
              fontFamily: "'Lato-Regular', Helvetica",
            }}
          >
            We transform brands into powerful growth engines. From strategic positioning to performance-driven campaigns, our solutions help you build lasting connections and drive measurable business results.
          </p>
        </div>

        {/* Impact Cards Grid - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="bg-[#FEFBF3] rounded-[13.69px] p-6 md:p-8 h-full flex flex-col transition-all duration-300 hover:shadow-xl"
              style={{ minHeight: "280px" }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-[#F97316] to-[#FB923C] flex items-center justify-center text-white mb-4 md:mb-6"
                style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}
              >
                {impact.icon}
              </div>

              {/* Content */}
              <h3
                className="text-black font-bold mb-3 md:mb-4"
                style={{
                  fontSize: "clamp(22px, 3vw, 29.937px)",
                  lineHeight: "1.2",
                  fontWeight: 800,
                  fontFamily: "'Manrope-ExtraBold', Helvetica",
                }}
              >
                {impact.title}
              </h3>
              <p
                className="text-[#6B7280] leading-relaxed flex-grow"
                style={{
                  fontSize: "clamp(15px, 1.8vw, 18px)",
                  lineHeight: "clamp(22px, 2.8vw, 27px)",
                  fontWeight: 400,
                  fontFamily: "'Lato-Regular', Helvetica",
                }}
              >
                {impact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

