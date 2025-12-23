"use client";

export default function HospitalityHero() {
  return (
    <section className="relative w-full min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[900px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/ninexfoldImages/hospitalityHero.png')" }}
      />
      

      {/* Content */}
      <div className="flex flex-col justify-center items-center gap-10 h-[710px] pt-[104px] pr-[131px] pb-[104px] pl-[135px] shrink-0 self-stretch relative z-10 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.1] animate-fade-in">
          Hospitality
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 max-w-4xl leading-[1.6] sm:leading-[1.7]">
          We power branding, technology, operations & global scaling so you can focus on growth.
        </p>
      </div>
    </section>
  );
}

