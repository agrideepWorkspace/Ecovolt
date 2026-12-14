import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ECOVOLT_IMAGES, SOLAR_PRODUCTS, type SolarProduct } from '../data/ecovoltData';

interface ProductShowcaseSectionProps {
  onOpenProductModal: (product: SolarProduct) => void;
}

// Radial tick marks around the vertical capsule cutout matching the reference design
const RADIAL_TICKS = Array.from({ length: 44 }, (_, i) => {
  const angleDeg = (i / 44) * 360;
  const angleRad = (angleDeg * Math.PI) / 180;
  const rxOuter = 166;
  const ryOuter = 232;
  const tickLen = i % 4 === 0 ? 11 : 6;
  const x1 = 180 + Math.cos(angleRad) * rxOuter;
  const y1 = 245 + Math.sin(angleRad) * ryOuter;
  const x2 = 180 + Math.cos(angleRad) * (rxOuter - tickLen);
  const y2 = 245 + Math.sin(angleRad) * (ryOuter - tickLen);
  return { x1, y1, x2, y2, major: i % 4 === 0 };
});

export default function ProductShowcaseSection({
  onOpenProductModal,
}: ProductShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProduct = SOLAR_PRODUCTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SOLAR_PRODUCTS.length) % SOLAR_PRODUCTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SOLAR_PRODUCTS.length);
  };

  return (
    <section
      id="products"
      className="relative w-full overflow-hidden bg-[#0A2B43] text-white py-20 sm:py-24 lg:py-28"
    >
      {/* Full-bleed dark rooftop solar photography */}
      <img
        src={ECOVOLT_IMAGES.productShowcase}
        alt="Twilight architectural view of rooftop monocrystalline solar array"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55 scale-[1.03] select-none"
      />

      {/* Measured ocean-blue contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(6, 33, 54, 0.94) 0%, rgba(9, 44, 70, 0.74) 48%, rgba(7, 34, 56, 0.92) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10">
        {/* Top Centered Eyebrow Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleNext}
            className="group inline-flex items-center gap-2 text-[12px] font-medium tracking-wide text-white/85 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
          >
            <svg
              viewBox="0 0 16 16"
              className="w-3 h-3 text-white/90 transition-transform duration-300 group-hover:rotate-45"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z" />
            </svg>
            <span>Explore Our Latest Products</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 3-Column Showcase Composition */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Title, Rating, Summary, See More */}
          <div className="lg:col-span-4 text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2 className="font-display text-[32px] sm:text-[38px] font-semibold leading-[1.12] tracking-tight text-white">
                  {activeProduct.titleLines[0]}
                  <br />
                  {activeProduct.titleLines[1]}
                  <br />
                  {activeProduct.titleLines[2]}
                </h2>

                {/* 5-Star Rating */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-1 text-amber-400" aria-label={`Rated ${activeProduct.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[12px] font-medium text-white/70 tabular-nums">
                    {activeProduct.rating} / 5.0
                  </span>
                </div>

                {/* Product Summary */}
                <p className="mt-5 text-[13.5px] sm:text-[14px] leading-[1.65] text-white/80 max-w-[330px]">
                  {activeProduct.description}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenProductModal(activeProduct)}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-white pb-1 border-b border-white/50 hover:border-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span>See More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Column: Sunlit Vertical Capsule Cutout + Radial Gauge Ring + Carousel Dots */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-[270px] h-[380px] sm:w-[300px] sm:h-[420px] flex items-center justify-center">
              {/* Outer Radial Tick Gauge Ring */}
              <svg
                viewBox="0 0 360 490"
                className="absolute inset-0 w-full h-full pointer-events-none select-none"
                aria-hidden="true"
              >
                {RADIAL_TICKS.map((tick, idx) => (
                  <line
                    key={idx}
                    x1={tick.x1}
                    y1={tick.y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    stroke="#FFFFFF"
                    strokeOpacity={tick.major ? 0.55 : 0.24}
                    strokeWidth={tick.major ? 1.3 : 1}
                    strokeLinecap="round"
                  />
                ))}
              </svg>

              {/* Vertical Capsule Window */}
              <div className="relative w-[205px] h-[335px] sm:w-[228px] sm:h-[372px] rounded-full overflow-hidden border border-white/35 shadow-[0_24px_60px_rgba(3,15,28,0.6)] bg-[#1D6AB5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeProduct.id}-img`}
                    src={activeProduct.capsuleImage}
                    alt={`${activeProduct.shortName} rooftop view`}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.4, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1.02 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ objectPosition: activeProduct.capsuleObjectPos }}
                    className="w-full h-full object-cover select-none"
                  />
                </AnimatePresence>
                {/* Crisp subtle inner rim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/25 pointer-events-none"
                />
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous product"
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Product slides">
                {SOLAR_PRODUCTS.map((prod, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View ${prod.shortName}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        isCurrent ? 'w-7 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next product"
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Technical Specs Stack */}
          <div className="lg:col-span-4 lg:pl-10">
            <AnimatePresence mode="wait">
              <motion.dl
                key={`${activeProduct.id}-specs`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 text-left lg:text-right"
              >
                {activeProduct.specs.map((spec) => (
                  <div key={spec.label} className="border-b border-white/10 pb-3.5 last:border-none last:pb-0">
                    <dt className="text-[11.5px] font-medium text-white/60 tracking-wide">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-display text-[15px] sm:text-[16px] font-semibold text-white tabular-nums tracking-tight">
                      {spec.value}
                      {spec.note && (
                        <span className="block text-[12.5px] font-normal text-white/75 mt-0.5">
                          {spec.note}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
