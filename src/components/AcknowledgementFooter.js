export default function AcknowledgementFooter() {
  return (
    <footer className="relative bg-white border-t border-gray-100 py-12 md:py-16 overflow-hidden">
      <div className="mx-auto max-w-[800px] px-5 lg:px-8 text-center relative z-10">
        <h3 className="text-sm font-bold text-brighte-navy mb-4 tracking-wide">
          Acknowledgement of Country
        </h3>
        <p className="text-sm text-brighte-grey leading-relaxed">
          Solvanta acknowledges the Traditional Custodians of Country throughout
          Australia and their connections to land, sea and community. We pay our
          respect to Elders past and present and extend that respect to all
          Aboriginal and Torres Strait Islander peoples.
        </p>
      </div>

      {/* Decorative pattern */}
      <div className="absolute right-0 bottom-0 w-[200px] h-[120px] opacity-[0.08] pointer-events-none hidden md:block">
        <svg viewBox="0 0 200 120" className="w-full h-full" fill="#14263D">
          <circle cx="180" cy="100" r="4" />
          <circle cx="165" cy="90" r="3" />
          <circle cx="190" cy="80" r="3" />
          <circle cx="170" cy="70" r="2.5" />
          <circle cx="185" cy="60" r="3" />
          <circle cx="160" cy="55" r="2" />
          <circle cx="175" cy="45" r="2.5" />
          <path
            d="M140 110 Q160 90 180 70 Q190 55 195 40"
            stroke="#14263D"
            strokeWidth="1.5"
            fill="none"
            opacity="0.5"
          />
          <path
            d="M130 100 Q150 80 170 60 Q180 45 185 30"
            stroke="#14263D"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          />
        </svg>
      </div>
    </footer>
  )
}
