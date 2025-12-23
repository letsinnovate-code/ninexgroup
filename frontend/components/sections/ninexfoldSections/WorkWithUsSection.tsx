export default function WorkWithUsSection() {
  return (
    <section id="careers" className="py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-[115px] bg-white">
      <div className="container max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-black font-manrope text-[54.567px] font-semibold leading-[120%] capitalize">
            Work with us
          </h2>
        </div>

        <div className="max-w-[1209px] mx-auto" style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {/* Large CTA Card */}
          <div 
            className="bg-white border border-[#bdbdbd]"
            style={{
              borderRadius: "11px",
              padding: "48px 64px",
              height: "446px",
            }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left side intentionally empty to mimic Figma spacing */}
              <div className="hidden md:block" />
              <div className="text-center md:text-left">
                <h3 
                  className="text-black capitalize mb-3"
                  style={{
                    fontSize: "35.989px",
                    lineHeight: "43.2px",
                    fontWeight: 600,
                    fontFamily: "'Manrope-SemiBold', Helvetica",
                  }}
                >
                  Ready to Build Your Business with Confidence?
                </h3>
                <p 
                  className="text-black mb-6"
                  style={{
                    fontSize: "25px",
                    lineHeight: "35.691px",
                    fontWeight: 400,
                    fontFamily: "'Lato-Regular', Helvetica",
                  }}
                >
                  Let&apos;s power your growth, while you focus on your vision.
                </p>
                <div className="flex justify-center md:justify-start">
                  <a
                    href="#quote"
                    className="text-white font-semibold inline-flex items-center transition-all duration-300 hover:-translate-y-1"
                    style={{
                      background: "linear-gradient(98deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)",
                      padding: "17px 32px",
                      borderRadius: "6px",
                      fontSize: "16px",
                      fontFamily: "'Be_Vietnam_Pro-SemiBold', Helvetica",
                    }}
                  >
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Two Smaller Cards */}
          <div className="grid md:grid-cols-2" style={{ gap: "13px" }}>
            {/* Join Our Team */}
            <div 
              className="bg-white border border-[#bdbdbd] flex flex-col justify-between"
              style={{
                borderRadius: "11px",
                padding: "48px 32px",
                height: "284px",
              }}
            >
              <div>
                <h3 
                  className="text-black capitalize mb-3"
                  style={{
                    fontSize: "35.989px",
                    lineHeight: "43.2px",
                    fontWeight: 600,
                    fontFamily: "'Manrope-SemiBold', Helvetica",
                  }}
                >
                  Join our team
                </h3>
                <p 
                  className="text-black"
                  style={{
                    fontSize: "25px",
                    lineHeight: "35.691px",
                    fontWeight: 400,
                    fontFamily: "'Lato-Regular', Helvetica",
                  }}
                >
                  See current job openings.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="#careers"
                  className="text-white font-semibold inline-flex items-center transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(98deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)",
                    fontFamily: "'Be_Vietnam_Pro-SemiBold', Helvetica",
                    padding: "17px 32px",
                    borderRadius: "6px",
                    fontSize: "16px",
                  }}
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Nine X */}
            <div 
              className="bg-white border border-[#bdbdbd] flex flex-col justify-between"
              style={{
                borderRadius: "11px",
                padding: "48px 32px",
                height: "284px",
              }}
            >
              <div>
                <h3 
                  className="text-black capitalize mb-3"
                  style={{
                    fontSize: "35.989px",
                    lineHeight: "43.2px",
                    fontWeight: 600,
                    fontFamily: "'Manrope-SemiBold', Helvetica",
                  }}
                >
                  Nine x
                </h3>
                <p 
                  className="text-black"
                  style={{
                    fontSize: "25px",
                    lineHeight: "35.691px",
                    fontWeight: 400,
                    fontFamily: "'Lato-Regular', Helvetica",
                  }}
                >
                  A specialised AI division delivering digital transformation across businesses.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="#ninex"
                  className="text-white font-semibold inline-flex items-center transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(98deg, rgba(18,212,255,1) 0%, rgba(25,89,250,1) 100%)",
                    fontFamily: "'Be_Vietnam_Pro-SemiBold', Helvetica",
                    padding: "17px 32px",
                    borderRadius: "6px",
                    fontSize: "16px",
                  }}
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

