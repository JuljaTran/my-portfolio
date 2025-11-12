import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react"

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
            <div className="text-center max-w-5xl">
                <h1
                ref={titleRef}
                className="font-heading font-bold text-7xl md:text-9xl lg:text-[12rem] leading-none tracking-tight mb-4"
                >
                PORTFOLIO
                </h1>
                <p ref={subtitleRef} className="font-mono text-lg md:text-xl tracking-wide">
                Julia Thien Kim Tran
                </p>
            </div>

            <div ref={arrowRef} className="absolute bottom-12">
                <ChevronDown className="w-8 h-8 text-muted-foreground" />
            </div>
        </section>
    );
}
