"use client";

import { useEffect, useState } from "react";
import { useCarousel } from "./ui/carousel";

export default function StepsFooter() {
  const { api } = useCarousel();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setActiveIndex(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    // Set initial index
    onSelect();

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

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
    api.scrollTo(index);
  };

  return (
    <footer className="w-full flex items-center px-4 md:px-12 py-2 md:py-3 relative z-10 bg-black/20 backdrop-blur-md shrink-0 overflow-x-auto lg:overflow-hidden scrollbar-hide border-t border-white/5">
      <div className="flex items-center justify-start lg:justify-between gap-4 lg:gap-0 w-full min-w-max lg:min-w-full">
        {steps.map((step) => {
          const isActive = activeIndex === step.index;
          return (
            <button
              key={step.number}
              onClick={() => handleStepClick(step.index)}
              className={`flex items-center gap-2 md:gap-3 px-3 py-1 md:px-4 md:py-2 rounded-lg shrink-0 text-left transition-all duration-300 focus:outline-none border-2 ${
                isActive 
                  ? "bg-white/20 border-white/40 scale-105 shadow-lg shadow-white/10" 
                  : "border-transparent hover:bg-white/5 hover:border-white/10"
              } text-white`}
            >
              <span className="text-2xl md:text-4xl font-bold">
                {step.number}
              </span>
              <div className="flex flex-col leading-none text-[10px] md:text-xs font-bold tracking-widest opacity-90">
                <span>NEXT</span>
                <span>LEVEL</span>
              </div>
            </button>
          );
        })}
        {/* Spacer for mobile/tablet scroll end */}
        <div className="w-4 lg:hidden shrink-0" />
      </div>
    </footer>
  );
}
