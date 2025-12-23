
interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: 'Business Intelligence & Real-Time Analytics',
    description: 'We turn raw operational and financial data into strategic insights through BI dashboards and custom analytics for efficiency, experience, and profitability.',
  },
  {
    title: 'Performance Dashboards & Goal-Track Reporting',
    description: 'Custom dashboards for sales, marketing, customer service, and operations that help you track KPIs anytime on any device.',
  },
  {
    title: 'Predictive & Advanced Analytics',
    description: 'AI/ML-powered models that predict demand, detect risks, reveal hidden patterns, and resource allocation.',
  },
  {
    title: 'Operational & Financial Analytics',
    description: 'Deep insights across cost control, revenue optimization, profitability by location, client, channel, and business units.',
  },
  {
    title: 'Data Visualization & Interactive Insights',
    description: 'Complex data presented through intuitive dashboards that guide business leaders to track trends, spot opportunities, and take immediate action.',
  },
  {
    title: 'Data Governance & Quality Management',
    description: 'We ensure data integrity, standardization, and secure data visualization to maintain confidence across reporting systems.',
  },
];

export default function Capabilities() {
  return (
    <section className="bg-white px-[5%] py-20 text-center">
      <h2 className="text-black font-manrope text-[46.27px] font-semibold leading-[120%] capitalize">Our Capabilities</h2>
      <p className="text-black text-center font-lato text-[19.775px] font-normal leading-[29.662px]">
        We transform scattered business data into clear, actionable insights. 
        From real-time performance dashboards to predictive forecasting, our 
        analytics systems help you make faster, smarter, and more-focused decisions.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="relative text-white text-left overflow-hidden"
            style={{ 
              width: "380px", 
              height: "387px",
              borderRadius: "4px",
              border: "1px solid #EDEDED",
              background: "#141414",
              padding: "32px",
              // background: "linear-gradient(180deg, #FF9D00 0%, #FF6200 100%)",
              // filter: "blur(56.099998474121094px)",
              
            }}
          >
            {/* SVG Background - Top Left - Orange Gradient */}
            <div className="absolute top-0 left-0 pointer-events-none" style={{ opacity: 0.8 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="154" height="168" viewBox="0 0 154 168" fill="none">
                <g filter={`url(#filter0_f_1_5518_${index})`}>
                  <circle cx="6.5" cy="20.5" r="57.5" fill={`url(#paint0_linear_1_5518_${index})`}/>
                </g>
                <defs>
                  <filter id={`filter0_f_1_5518_${index}`} x="-140.3" y="-126.3" width="293.6" height="293.6" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
                    <feGaussianBlur stdDeviation="44.65" result="effect1_foregroundBlur_1_5518"/>
                  </filter>
                  <linearGradient id={`paint0_linear_1_5518_${index}`} x1="6.5" y1="-37" x2="6.5" y2="78" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF9D00"/>
                    <stop offset="1" stopColor="#FF6200"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* SVG Background - Bottom Right - Orange Gradient */}
            <div className="absolute bottom-0 right-0 pointer-events-none" style={{ opacity: 0.7 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="254" height="216" viewBox="0 0 254 216" fill="none">
                <g filter={`url(#filter0_f_1_5519_${index})`}>
                  <circle cx="196.7" cy="196.7" r="84.5" fill={`url(#paint0_linear_1_5519_${index})`}/>
                </g>
                <defs>
                  <filter id={`filter0_f_1_5519_${index}`} x="0.000198364" y="-4.57764e-05" width="393.4" height="393.4" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
                    <feGaussianBlur stdDeviation="56.1" result="effect1_foregroundBlur_1_5519"/>
                  </filter>
                  <linearGradient id={`paint0_linear_1_5519_${index}`} x1="196.7" y1="112.2" x2="196.7" y2="281.2" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF9D00"/>
                    <stop offset="1" stopColor="#FF6200"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            {/* Content */}
            <div className="relative z-10 h-full flex flex-col">
              <h3 
                className="text-white font-bold mb-4"
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontSize: "20.444px",
                  fontWeight: 700,
                  lineHeight: "134%",
                  color: "#FFFFFF",
                }}
              >
                {service.title}
              </h3>
              <p 
                className="text-white mb-6 flex-grow"
                style={{
                  fontFamily: "var(--font-lato), Lato, sans-serif",
                  fontSize: "19.775px",
                  fontStyle: "normal",
                  fontWeight: 400,
                  lineHeight: "29.662px",
                  color: "#FFFFFF",
                }}
              >
                {service.description}
              </p>
              <button 
                className="text-white rounded transition-colors font-semibold"
                style={{
                  width: "171px",
                  height: "44px",
                  borderRadius: "4px",
                  background: "linear-gradient(180deg, #FF9D00 0%, #FF6200 100%)",
                  color: "#FFFFFF",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}