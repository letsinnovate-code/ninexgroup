"use client";

export default function AnalyticsContact() {
  return (
    <section className="py-16 md:py-20 lg:py-24 px-4 md:px-8 bg-gradient-to-b from-[#282828] to-[#000000]">
      <div className="container max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Left Column - Text */}
          <div className="text-white flex flex-col items-start justify-center">
            <h2 className="text-white font-manrope text-[46.27px] font-semibold leading-[120%] capitalize">
              Get In Touch
            </h2>
            <p className="text-white font-lato text-[19.775px] pt-4 font-normal leading-[29.662px] text-justify">
              Need more information?
              <br />
              We will take approximately 3-5 working 
              <br />days to respond to your enquiry.
            </p>
            
          </div>

          {/* Right Column - Form */}
          <div>
            <form className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-[#C4C4C4] text-sm font-medium mb-2">
                   
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-white text-[#C4C4C4] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-all"
                  placeholder="Your name"
                />
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-[#C4C4C4] text-sm font-medium mb-2">
                     
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-white text-[#C4C4C4] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[#C4C4C4] text-sm font-medium mb-2">
                     
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-white text-[#C4C4C4] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-all"
                    placeholder="+1 234 567 890"
                  />
                </div>
              </div>

              {/* Website */}
              <div>
                <label htmlFor="website" className="block text-white text-sm font-medium mb-2">
                  
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  required
                  className="w-full px-4 py-3 bg-white text-[#C4C4C4] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-all"
                  placeholder="https://yourwebsite.com"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-white text-sm font-medium mb-2">
                 
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-white text-[#C4C4C4] rounded-md focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full text-white font-semibold px-6 py-4 transition-all duration-300 text-base md:text-lg"
                style={{
                  borderRadius: "6px",
                  background: "var(--1, linear-gradient(180deg, #FF9D00 0%, #FF6200 100%))",
                }}
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

