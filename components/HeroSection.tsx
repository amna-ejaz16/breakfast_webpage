import Image from "next/image";


interface HeroSectionProps {
  theme?: "red" | "blue" | "magenta" | "green";
}

export default function HeroSection({ theme = "red" }: HeroSectionProps) {
  const images = theme === "blue" 
    ? { thumbnails: ["b1", "b2", "b3", "b4"], main: "/b5.png", activeIndex: 1 }
    : theme === "magenta"
    ? { thumbnails: ["b1", "b2", "b3", "b4"], main: "/m1.png", activeIndex: 2 }
    : theme === "green"
    ? { thumbnails: ["b1", "b2", "b3", "b4"], main: "/s1.png", activeIndex: 3 }
    : { thumbnails: ["p1", "p2", "p3", "p5"], main: "/p4.png", activeIndex: 0 };

  const content = {
    red: {
      heading: "SWEET STRAWBERRY BLISS",
      description: "Indulge in fluffy waffles topped with sun-ripened berries and maple syrup."
    },
    blue: {
      heading: "CALM MORNING BREW",
      description: "Start your day with a velvet latte and artisanal breakfast blends."
    },
    magenta: {
      heading: "RICH CHOCOLATE VELVET",
      description: "Decadent dark chocolate drizzles meet crispy, golden breakfast perfection."
    },
    green: {
      heading: "FRESH GARDEN HARVEST",
      description: "Nourish your soul with vibrant greens, avocado, and seasonal farm fruits."
    }
  }[theme];

  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-4 md:px-12 py-2 lg:py-2 relative z-10 w-full max-w-screen-2xl mx-auto h-full max-h-full gap-2 lg:gap-8 overflow-y-auto lg:overflow-hidden">
      {/* Left Content */}
      <div className="flex flex-col w-full lg:w-1/2 shrink-0 lg:shrink justify-center min-h-fit lg:h-full max-w-2xl mx-auto lg:mx-0 py-4 lg:py-0">
        <h1 
          className="font-serif leading-tight mb-2 md:mb-5 text-center lg:text-left"
          style={{ fontSize: 'clamp(1.5rem, 6vw, 4rem)' }}
        >
          {content.heading}
        </h1>
        <p 
          className="leading-relaxed mb-4 md:mb-8 text-white/90 text-center lg:text-left text-balance"
          style={{ fontSize: 'clamp(0.875rem, 1.2vw, 1.125rem)' }}
        >
          {content.description}
        </p>

        {/* Thumbnails */}
        <div className="flex items-center justify-center lg:justify-start gap-3 md:gap-5 mb-4 lg:mb-10">
          {images.thumbnails.map((img, index) => (
            <div key={img} className="flex flex-col items-center gap-2 md:gap-3">
              <div 
                className="relative rounded-full overflow-hidden border-2 border-transparent hover:border-white transition-all cursor-pointer"
                style={{ width: 'clamp(2.5rem, 4vw, 4.5rem)', height: 'clamp(2.5rem, 4vw, 4.5rem)' }}
              >
                <Image
                  src={`/${img}.png`}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 40px, 80px"
                />
              </div>
              {/* Active Indicator */}
              {index === images.activeIndex && (
                <div className="h-0.5 bg-white rounded-full" style={{ width: 'clamp(1.5rem, 3vw + 0.5rem, 3rem)' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Content - Large Image */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center relative flex-1 lg:flex-none min-h-[25vh] lg:min-h-0 lg:h-full overflow-hidden pb-4 lg:pb-0">
        {/* We use an aspect-square container bounded by max height/width so it never overflows */}
        <div 
          className="relative aspect-square w-[70%] md:w-[60%] lg:w-full mx-auto lg:mx-0 lg:ml-auto"
          style={{ 
            maxWidth: 'min(100%, 75vh)',
            maxHeight: '100%'
          }}
        >
          <Image
            src={images.main}
            alt="Delicious Breakfast"
            fill
            className="object-contain"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
