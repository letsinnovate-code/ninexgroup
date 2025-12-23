"use client";

export default function WorkWithUs() {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 bg-[#ECF9FB]">
      <div className="container max-w-[1200px] mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A0A0A] leading-[1.1]">
            Work With Us
          </h2>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Image */}
            <div className="relative h-[300px] sm:h-[400px] md:h-full min-h-[400px] bg-gradient-to-br from-gray-800 to-gray-900">
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80" style={{ backgroundImage: "url('/images/globalImage.png')" }} />
              <div className="absolute inset-0 flex items-center justify-center">
             
              </div>
            </div>

            {/* Right Side - Text Content */}
            <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A0A0A] mb-4 sm:mb-6 leading-[1.2]">
                Ready To Build Your Business With Confidence?
              </h3>
              <p className="text-base sm:text-lg text-[#6B7280] mb-6 sm:mb-8 leading-[1.6]">
                Let&apos;s power your growth, while you focus on your vision.
              </p>
              <div>
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center bg-[#0A66FF] text-white text-sm sm:text-base font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg hover:bg-[#0052CC] transition-colors duration-300 shadow-md hover:shadow-lg"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


