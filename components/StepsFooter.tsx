"use client";

import { useCarousel } from "./ui/carousel";

export default function StepsFooter() {
  const { api } = useCarousel();

  const steps = [
    { number: "01", index: 0 },
    { number: "02", index: 1 },
    { number: "03", index: 2 },
    { number: "04", index: 3 },
    { number: "05", index: 4 },
    { number: "06", index: 5 },
  ];

  const handleStepClick = (index: number) => {
    if (!api) return;
    // Map index 4 to 0 and index 5 to 1
    api.scrollTo(index % 4);
  };

  return (
    <footer className="w-full flex justify-between items-center px-4 md:px-12 py-4 relative z-10 bg-black/10 backdrop-blur-sm shrink-0 overflow-x-auto">
      {steps.map((step) => (
        <button
          key={step.number}
          onClick={() => handleStepClick(step.index)}
          className="flex items-center gap-1 md:gap-2 mx-2 md:mx-0 shrink-0 text-left hover:text-white/80 transition-colors focus:outline-none"
        >
          <span className="text-2xl md:text-4xl font-bold">{step.number}</span>
          <div className="flex flex-col leading-none text-[10px] md:text-xs font-bold tracking-widest">
            <span>NEXT</span>
            <span>LEVEL</span>
          </div>
        </button>
      ))}
    </footer>
  );
}
