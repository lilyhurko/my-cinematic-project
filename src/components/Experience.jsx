import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

import smokeVideo from "../assets/background-smoke.mp4";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const container = useRef();
  const cursorRef = useRef(null);
  const videoRef = useRef(null);
  const horizontalSection = useRef();
  const pinTarget = useRef();

  useGSAP(
    () => {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.to(".preloader", {
        yPercent: -100,
        duration: 1.2,
        delay: 1,
        ease: "power4.inOut",
      });

      gsap.to(".hero-title", {
        scale: 2,
        opacity: 0,
        filter: "blur(40px)",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      const scrollWidth = horizontalSection.current.offsetWidth - window.innerWidth;
      
      gsap.to(horizontalSection.current, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: pinTarget.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });

      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        gsap.to(cursorRef.current, {
          x: clientX, y: clientY,
          duration: 0.6, ease: "power2.out",
        });
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;
        gsap.to(videoRef.current, {
          x: xPos, y: yPos,
          duration: 1.5, ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        lenis.destroy();
      };
    },
    { scope: container }
  );

  const cardData = [
    { id: "01", name: "Hannah Beachler", role: "Production Designer" },
    { id: "02", name: "Jasmine Alexia", role: "Storyboard Artist" },
    { id: "03", name: "Alicia Diaz", role: "Sculptor" },
    { id: "04", name: "Naya Spencer", role: "Software Engineer" },
  ];

  return (
    <div ref={container} className="relative min-h-screen text-white bg-black">
      
      <div className="preloader fixed inset-0 z-[10000] bg-black flex items-center justify-center">
        <span className="text-[10px] tracking-[0.8em] uppercase animate-pulse">Loading Essence</span>
      </div>

      <div ref={cursorRef} className="fixed top-0 left-0 w-8 h-8 border border-white mix-blend-difference rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block" />

      {/* ВІДЕО ШАР */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-[130%] min-h-[130%] w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover opacity-60 brightness-75"
        >
          <source src={smokeVideo} type="video/mp4" />
        </video>
      </div>

      {/* КОНТЕНТ */}
      <div className="relative z-10">
        <section className="hero-section h-[150vh] flex flex-col items-center justify-start pt-[35vh]">
          <h1 className="hero-title sticky top-[40vh] text-7xl md:text-[10rem] font-display uppercase tracking-[0.3em] text-center">
            Essence
          </h1>
        </section>

        <section className="h-screen flex items-center justify-center px-10">
          <p className="max-w-4xl text-3xl md:text-5xl font-light italic font-display text-center opacity-80">
            "Beauty is the illumination of your soul. Everything starts with a breath."
          </p>
        </section>

        <div ref={pinTarget} className="overflow-hidden">
          <section ref={horizontalSection} className="relative h-screen flex items-center px-[10vw] gap-[5vw] w-fit">
            <div className="flex-shrink-0 w-[40vw]">
              <h2 className="text-sm tracking-[0.4em] uppercase opacity-40 mb-6">Origin Stories</h2>
              <p className="text-5xl md:text-7xl font-display uppercase italic">The Creators</p>
            </div>

            {cardData.map((item) => (
              <div key={item.id} className="info-card flex-shrink-0 w-[80vw] md:w-[28vw] aspect-[3/4] relative border border-white/10 bg-white/[0.03] backdrop-blur-3xl p-10 flex flex-col justify-end group transition-all duration-700">
                <span className="text-[10px] opacity-30 mb-2">{item.id} / ARCHIVE</span>
                <h3 className="text-3xl font-display uppercase mb-2">{item.name}</h3>
                <p className="text-[10px] opacity-50 mb-8 uppercase tracking-widest">{item.role}</p>
                <button className="text-[9px] tracking-[0.4em] border border-white/20 px-8 py-4 self-start hover:bg-white hover:text-black transition-all">View Profile</button>
              </div>
            ))}
          </section>
        </div>

        <footer className="h-screen flex items-center justify-center border-t border-white/5 bg-black/20 backdrop-blur-md">
          <p className="text-[10px] tracking-[0.8em] uppercase opacity-20">Final Perspective</p>
        </footer>
      </div>

    </div>
  );
}