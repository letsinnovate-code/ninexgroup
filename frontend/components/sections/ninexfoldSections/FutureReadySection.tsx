type Card = { titleTop: string; titleBottom: string; image: string };

const cards: Card[] = [
  { titleTop: "Best In", titleBottom: "Talent", image: "/images/ninexfoldImages/bestintalent.jpg" },
  { titleTop: "Leaders In", titleBottom: "Technology", image: "/images/ninexfoldImages/leader.jpg" },
  { titleTop: "Inclusive", titleBottom: "Growth", image: "/images/ninexfoldImages/inclusivegrowth.jpg" },
];

export default function FutureReadySection() {
  return (
    <section className="section-padding bg-[#E9F7FF]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-black font-manrope text-[54.567px] font-semibold leading-[120%] capitalize">Future Ready</h2>
          <p className="text-lg text-gray-600 mt-3">Leveraging Talent and Technology</p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="relative h-[460px] md:h-[520px] rounded-2xl overflow-hidden shadow-card group cursor-pointer"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{backgroundImage: `url('${card.image}')`}}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Text Overlay (top-left) */}
              <div className="absolute top-0 left-0 right-0 pt-6 md:pt-8 pl-6 md:pl-7 pr-6">
                <h3 className="text-2xl md:text-[28px] font-bold text-white leading-tight">
                  <span className="block">{card.titleTop}</span>
                  <span className="block">{card.titleBottom}</span>
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

