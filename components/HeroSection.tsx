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

  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-2 relative z-10 w-full max-w-screen-2xl mx-auto h-full max-h-full gap-4 lg:gap-8">
      {/* Left Content */}
      <div className="flex flex-col w-full lg:w-1/2 shrink lg:shrink-0 justify-center h-full max-w-2xl mx-auto lg:mx-0">
        <h1 
          className="font-serif leading-none mb-3 md:mb-5"
          style={{ fontSize: 'clamp(3rem, 8vw + 1rem, 7rem)' }}
        >
          BREAKFAST
        </h1>
        <p 
          className="leading-relaxed mb-5 md:mb-8 text-white/90"
          style={{ fontSize: 'clamp(0.75rem, 1vw + 0.5rem, 1rem)' }}
        >
          Breakfast, often referred to as the &apos;most important meal of the day&apos;, provides essential
          nutrients to kick start our day. It includes a variety of foods, like fruits, cereals, dairy
          products, and proteins, that contribute to a balanced diet. Eating a healthy breakfast can
          improve concentration and performance, boost physical endurance, and lower cholesterol
          levels.
        </p>

        {/* Thumbnails */}
        <div className="flex items-center gap-3 md:gap-5 mb-6 md:mb-10">
          {images.thumbnails.map((img, index) => (
            <div key={img} className="flex flex-col items-center gap-2 md:gap-3">
              <div 
                className="relative rounded-full overflow-hidden border-2 border-transparent hover:border-white transition-all cursor-pointer"
                style={{ width: 'clamp(3rem, 6vw + 1rem, 6rem)', height: 'clamp(3rem, 6vw + 1rem, 6rem)' }}
              >
                <Image
                  src={`/${img}.png`}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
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
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center relative flex-1 min-h-0 overflow-hidden">
        {/* We use an aspect-square container bounded by max height/width so it never overflows */}
        <div 
          className="relative aspect-square mx-auto lg:mx-0 lg:ml-auto"
          style={{ 
            width: '100%', 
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
          />
        </div>
      </div>
    </section>
  );
}
