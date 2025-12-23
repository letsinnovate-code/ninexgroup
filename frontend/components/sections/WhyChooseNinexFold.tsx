"use client";

export default function WhyChooseNinexFold() {
  const reasons = [
    {
      title: "Strategy + Creative Execution Under One Roof",
      image: "/images/growth.jpg",
      gradient: "linear-gradient(87.5deg, rgba(0,0,0,0) 1.95%, rgba(0,0,0,1) 99.96%)",
    },
    {
      title: "Data-Driven & Performance-Focused Marketing",
      image: "/images/finance.jpg",
      gradient: "linear-gradient(-89.13deg, rgba(0,0,0,0) 27.06%, rgba(0,0,0,1) 99.62%)",
    },
    {
      title: "Consistency Across Brand, Media & Growth",
      image: "/images/bestintalent.jpg",
      gradient: "linear-gradient(to left, rgba(0,0,0,0) 32.67%, rgba(0,0,0,1) 100%)",
    },
    {
      title: "Long-Term Revenue & Awareness Building",
      image: "/images/inclusivegrowth.jpg",
      gradient: "linear-gradient(-89.78deg, rgba(0,0,0,0) 0.11%, rgba(0,0,0,1) 74.07%)",
    },
  ];

  return (
    <section className="bg-[#ebfbff]" style={{ paddingTop: "64px", paddingBottom: "64px", paddingLeft: "115px", paddingRight: "115px" }}>
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <h2 
          className="text-black whitespace-nowrap text-center mx-auto"
          style={{
            width: "788px",
            fontSize: "54.567px",
            lineHeight: "65.5px",
            fontWeight: 600,
            fontFamily: "'Manrope-SemiBold', Helvetica",
            margin: "0 auto 50px",
          }}
        >
          Why Brands Choose Ninexfold
        </h2>

        {/* Cards Grid - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "13px" }}>
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="relative overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              style={{
                height: "305.75px",
                borderRadius: "13.69px",
              }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url('${reason.image}')` }}
              />

              {/* Dark Overlay with custom gradient */}
              <div 
                className="absolute inset-0"
                style={{ 
                  borderRadius: "13.69px",
                  background: reason.gradient,
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 flex items-end" style={{ padding: "58px 32px 32px" }}>
                <h3 
                  className="text-white"
                  style={{
                    fontSize: "29.937px",
                    lineHeight: "normal",
                    fontWeight: 800,
                    margin: "0",
                    height: "122px",
                    fontFamily: "'Manrope-ExtraBold', Helvetica",
                  }}
                >
                  {reason.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

