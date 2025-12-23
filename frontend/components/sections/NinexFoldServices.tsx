"use client";

export default function NinexFoldServices() {
  const services = [
    {
      title: "Analytics & Reporting",
      image: "/images/growth.jpg",
      buttonStyle: "border",
    },
    {
      title: "Branding & Strategy Development",
      image: "/images/whoweare1.jpg",
      buttonStyle: "gradient",
    },
    {
      title: "Growth Management & Revenue Strategy",
      image: "/images/finance.jpg",
      buttonStyle: "border",
    },
    {
      title: "Digital Marketing",
      image: "/images/bestintalent.jpg",
      buttonStyle: "border",
    },
    {
      title: "Marketing Automation",
      image: "/images/inclusivegrowth.jpg",
      buttonStyle: "border",
    },
  ];

  return (
    <section className="bg-white overflow-hidden" style={{ paddingTop: "64px", paddingBottom: "64px", paddingLeft: "115px", paddingRight: "115px" }}>
      <div className="max-w-[1440px] mx-auto">
        {/* Section Title */}
        <div className="text-center" style={{ marginBottom: "64px" }}>
          <h2 
            className="text-black whitespace-nowrap mx-auto"
            style={{
              width: "290px",
              fontSize: "46.27px",
              lineHeight: "55.5px",
              fontWeight: 600,
              fontFamily: "'Manrope-SemiBold', Helvetica",
              margin: "0 auto 4px",
            }}
          >
            Our Services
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

        {/* Service Cards - Grid with horizontal scroll on mobile */}
        <div className="relative">
          <div className="flex gap-0 overflow-x-auto pb-4 scrollbar-hide lg:grid lg:grid-cols-4 lg:overflow-x-visible" style={{ scrollSnapType: "x mandatory" }}>
            {services.map((service, index) => (
              <div
                key={index}
                className="relative flex-shrink-0 overflow-hidden group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                style={{ 
                  height: "501px",
                  width: "377px",
                  borderRadius: "13.69px",
                  scrollSnapAlign: "start",
                  marginRight: index < services.length - 1 ? "16px" : "0",
                }}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                {/* Dark Overlay */}
                <div 
                  className="absolute inset-0"
                  style={{
                    borderRadius: "13.69px",
                    background: "linear-gradient(to top, rgba(0,0,0,0) 32.706%, rgba(0,0,0,1) 99.97%)",
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end" style={{ padding: "32px" }}>
                  {/* Title */}
                  <h3 
                    className="text-white"
                    style={{
                      fontSize: "29.937px",
                      lineHeight: "normal",
                      fontWeight: 600,
                      margin: "41px 0 24px 0",
                      height: "118px",
                      fontFamily: "'Manrope-SemiBold', Helvetica",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Learn More Button */}
                  <a
                    href="#"
                    className={`inline-flex w-full items-center justify-center font-semibold transition-all duration-300 ${
                      service.buttonStyle === "gradient"
                        ? "text-white hover:opacity-90"
                        : "bg-transparent border border-white text-white hover:bg-white hover:text-black"
                    }`}
                    style={{
                      background: service.buttonStyle === "gradient" 
                        ? "linear-gradient(98deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)"
                        : "transparent",
                      padding: "17px 32px",
                      borderRadius: "6px",
                      fontSize: "16px",
                      fontFamily: "'Be_Vietnam_Pro-SemiBold', Helvetica",
                    }}
                  >
                    Learn More
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {/* Carousel Arrow - Only visible on large screens */}
          <button
            className="hidden xl:flex absolute rounded-full bg-white backdrop-blur-[3.6px] items-center justify-center shadow-[0px_0px_19.8px_#000000] cursor-pointer hover:opacity-90 transition-opacity"
            style={{ 
              top: "221px",
              right: "115px",
              width: "59px", 
              height: "59px",
            }}
            aria-label="Next service"
          >
            <span 
              className="text-black"
              style={{ 
                fontSize: "38.909px",
                fontFamily: "'Manrope-Light', Helvetica",
                fontWeight: 300,
              }}
            >
              &gt;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

