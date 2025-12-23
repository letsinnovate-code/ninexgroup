type Card = { 
  line1: string; 
  line2: string; 
  line3: string; 
  image: string 
};

const cards: Card[] = [
  { line1: "Educated", line2: "870k+ Girls Till", line3: "Date", image: "/images/ninexfoldImages/whoweare1.png" },
  { line1: "Empowered", line2: "1M+ Women Till", line3: "Date", image: "/images/ninexfoldImages/whoweare2.png" },
  { line1: "Embracing", line2: "Sustainability", line3: "Since 2008", image: "/images/ninexfoldImages/whoweare3.png" },
  { line1: "Ensuring Highest", line2: "Standards Of", line3: "Governance", image: "/images/ninexfoldImages/whoweare4.png" },
];

export default function WhoWeAreSection() {
  return (
    <section id="who" className="section-padding bg-[#E9F7FF]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-black font-manrope text-[54.567px] font-semibold leading-[120%] capitalize">Who We Are: Purpose Led</h2>
          <p className="text-lg text-gray-600 mt-3">Driving positive change for People and Planet</p>
        </div>

        {/* Cards Grid - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="relative h-[300px] overflow-hidden shadow-card group cursor-pointer transition-transform duration-300 group-hover:scale-105"
              style={{
                borderRadius: "13.69px",
              }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0"
                style={{
                  background: ` url('${card.image}') lightgray 50% / cover no-repeat`,
                 
                }}
              />
              
              {/* Text Overlay - positioned on left side */}
              <div className="absolute bottom-0 left-0 p-6 z-10">
                <div 
                  className="text-left text-[29.937px] font-extrabold capitalize leading-normal text-white py-10"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  }}
                >
                  <div>{card.line1}</div>
                  <div>{card.line2}</div>
                  <div>{card.line3}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

