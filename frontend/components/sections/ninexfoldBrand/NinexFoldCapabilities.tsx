"use client";

export default function NinexFoldCapabilities() {
  const capabilities = [
    {
      title: "Brand Strategy & Positioning",
      description: "We develop comprehensive brand strategies that differentiate your business, resonate with your target audience, and drive long-term growth.",
    },
    {
      title: "Creative Design & Visual Identity",
      description: "From logos to complete brand systems, we create visually compelling identities that communicate your values and connect with customers.",
    },
    {
      title: "Digital Marketing & Campaigns",
      description: "Data-driven marketing campaigns across all channels—social media, email, content, SEO, and paid advertising—to maximize ROI.",
    },
    {
      title: "Content Strategy & Production",
      description: "Engaging content that tells your story, builds trust, and converts prospects into loyal customers across all touchpoints.",
    },
    {
      title: "Marketing Automation & Operations",
      description: "Streamlined marketing operations with automation tools that nurture leads, personalize experiences, and scale your growth efficiently.",
    },
    {
      title: "Performance Analytics & Optimization",
      description: "Continuous monitoring, analysis, and optimization of brand performance to ensure every campaign delivers measurable results.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-[115px] bg-white">
      <div className="container max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            className="text-black capitalize mb-4"
            style={{
              fontSize: "clamp(32px, 4.5vw, 46.27px)",
              lineHeight: "clamp(38px, 5.5vw, 55.5px)",
              fontWeight: 600,
              fontFamily: "'Manrope-SemiBold', Helvetica",
            }}
          >
            Our Capabilities
          </h2>
          <div
            className="mx-auto"
            style={{
              width: "95px",
              height: "3px",
              background: "linear-gradient(96.4deg, #12D4FF 27.64%, #1959FA 73.51%)",
            }}
          />
        </div>

        {/* Capabilities Grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#0B0B0B] to-[#1A1A1A] rounded-[13.69px] p-6 md:p-8 text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              style={{ minHeight: "280px" }}
            >
              <div
                className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-[#F97316] to-[#FB923C] flex items-center justify-center mb-4 md:mb-6"
                style={{ fontSize: "clamp(20px, 2.5vw, 32px)" }}
              >
                •
              </div>
              <h3
                className="text-white font-semibold mb-3 md:mb-4"
                style={{
                  fontSize: "clamp(18px, 2.5vw, 24px)",
                  lineHeight: "1.3",
                  fontWeight: 600,
                  fontFamily: "'Manrope-SemiBold', Helvetica",
                }}
              >
                {capability.title}
              </h3>
              <p
                className="text-white/80 leading-relaxed"
                style={{
                  fontSize: "clamp(14px, 1.8vw, 16px)",
                  lineHeight: "clamp(20px, 2.5vw, 24px)",
                  fontWeight: 400,
                  fontFamily: "'Lato-Regular', Helvetica",
                }}
              >
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

