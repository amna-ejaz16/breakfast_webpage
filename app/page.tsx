import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StepsFooter from "@/components/StepsFooter";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const themes = [
  {
    id: "red",
    bg: "bg-primary",
    shape1: "bg-primary-light",
    shape2: "bg-primary-dark",
  },
  {
    id: "blue",
    bg: "bg-[#133A54]",
    shape1: "bg-[#184B6C]",
    shape2: "bg-[#0E2D42]",
  },
  {
    id: "magenta",
    bg: "bg-[#873E50]",
    shape1: "bg-[#9E4C60]",
    shape2: "bg-[#692E3D]",
  },
  {
    id: "green",
    bg: "bg-[#085C58]",
    shape1: "bg-[#0B726D]",
    shape2: "bg-[#054441]",
  },
] as const;

export default function Home() {
  return (
    <main className="relative h-screen w-screen flex flex-col overflow-hidden text-foreground font-sans m-0 p-0">
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        autoplayInterval={3000}
        className="w-full h-full"
      >
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>

        <CarouselContent className="h-full">
          {[...Array(6)].map((_, index) => {
            const theme = themes[index % themes.length];
            return (
              <CarouselItem key={index} className="h-full">
                <div className={`relative h-full w-full overflow-hidden ${theme.bg}`}>
                  {/* Background Decorative Shapes */}
                  <div className={`absolute -top-[10%] -left-[10%] w-[60vw] h-[100vh] ${theme.shape1} rounded-full -z-0 opacity-100 mix-blend-normal transform -rotate-12`} />
                  <div className={`absolute -bottom-[20%] -right-[5%] w-[40vw] h-[40vw] ${theme.shape2} rounded-full -z-0 opacity-80 mix-blend-normal`} />

                  {/* Content wrapper */}
                  <div className="relative z-10 flex flex-col h-full w-full pt-16 lg:pt-20 pb-32 lg:pb-32">
                    <div className="flex-1 flex items-center min-h-0 overflow-hidden">
                      <HeroSection theme={theme.id} />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <div className="absolute bottom-0 left-0 right-0 z-50">
          <StepsFooter />
        </div>
      </Carousel>
    </main>
  );
}
