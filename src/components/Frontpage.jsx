import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import spriteLogoTop from "../assets/image2.png"
import wakandaLogoTop from "../assets/image3.png"
import Image11 from "../assets/image11.png"

export default function Frontpage() {
  const containerRef = useRef(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline();

    // Loading animation - counts from 1% to 100% quickly
    const loadingTimeline = gsap.timeline();
    
    loadingTimeline.to({}, {
      duration: 3, // 3 seconds total for loading
      onUpdate: function() {
        const progress = Math.min(100, Math.floor(this.progress() * 100));
        setLoadingProgress(progress);
      },
      onComplete: function() {
        setLoadingProgress(100);
        // After loading completes, hide loading and start content animations
        setTimeout(() => {
          setIsLoadingComplete(true);
        }, 500);
      }
    });

    // Your existing animations
    tl.fromTo(
      ".hero-title",
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );

    tl.fromTo(
      ".hero-subtitle",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
      "-=0.8"
    );

    tl.fromTo(
      ".hero-btn",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.6"
    );
  }, []);

  useEffect(() => {
    if (isLoadingComplete) {
      const t = setTimeout(() => navigate('/hero'), 700);
      return () => clearTimeout(t);
    }
  }, [isLoadingComplete, navigate]);

  return (
    <section
      ref={containerRef}
      className="
        relative
        w-screen h-screen
        overflow-hidden text-white
        flex items-center justify-center
        bg-black bg-center bg-no-repeat 
      "
    > 
      <img
        src={Image11}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
       
      <div className="absolute left-1/2  -translate-x-1/2 flex items-center gap-1 md:gap-2 z-30 top-40">
        <img
          src={spriteLogoTop}
          alt="Sprite Zero Sugar logo"
          className="h-12 md:h-12 lg:h-18"
        />
        <span className="text-white text-base ">×</span>
        <img
          src={wakandaLogoTop}
          alt="Black Panther Wakanda Forever logo"
          className="h-12 md:h-12 lg:h-18"
        />
      </div>

      {/* Content Container (Central Layer) */}
      <div className="relative z-20 text-center px-3 max-w-[1400px]">
        <h1
          className="hero-title glow-text font-bold tracking-tight leading-[0.85] text-[3.25rem] md:text-[5.5rem] lg:text-[8.5rem] drop-shadow-[0_10px_40px_rgba(0,255,150,0.12)]"
          style={{ textTransform: "uppercase" }}
        >
          <div className="relative inline-block mx-auto mt-17">
            <span
              className="absolute -left-8 -top-6 md:-left-16 md:-top-10 lg:-left-14 lg:top-0 text-[0.65rem] md:text-[0.95rem] lg:text-[1.2rem] tracking-widest text-green-50 glow-text font-ilroy"
              aria-hidden
            >
              THE
            </span>

            <span
              className="block text-center font-cinzel tracking-[0.12em] md:tracking-[0.18em] lg:tracking-[0.08em] font-semibold text-[3.5rem] md:text-[12rem] lg:text-[3rem] leading-[0.78] text-white drop-shadow-[0_12px_48px_rgba(0,255,140,0.12)]"
              style={{ textTransform: "uppercase" }}
            >
              HALL
            </span>

            <span
              className="absolute -right-8 -top-6 md:-right-16 md:-top-10 lg:-right-10 lg:top-4 text-[0.65rem] md:text-[0.95rem] lg:text-[1.2rem] tracking-widest text-green-50 glow-text font-ilroy"
              aria-hidden
            >
              OF
            </span>
          </div>
          <span className="text-white block -mt-2 ">
            <span
              className="block text-[4.2rem] md:text-[3rem] lg:text-[3rem] "
              style={{
                letterSpacing: "-0.02em",
                lineHeight: 0.9,
              }}
            >
              <p className="tracking-[0.12em] font-ilroy md:tracking-[0.18em] lg:tracking-[0.05em]">ZERO LIMITS</p>
            </span>
          </span>
        </h1>

        {/* Loading Animation - Positioned under the main text */}
        {!isLoadingComplete && (
          <div className="flex flex-col items-center justify-center">
            <div className="text-white text-3xl md:text-4xl font-bold mb-3 font-mono tracking-tight">
              {loadingProgress}%
            </div>
            
            {/* Loading Bar Container */}
            <div className="w-48 md:w-64 h-1.5 bg-green-200 rounded-full overflow-hidden mb-2">
              {/* Loading Bar Progress */}
              <div 
                className="h-full bg-green-400 transition-all duration-100 ease-out"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            
            {/* Loading Text */}
            <div className="text-white text-xs md:text-sm tracking-widest uppercase opacity-80">
              Loading Experience...
            </div>
          </div>
        )}
      </div>
    </section>
  );
}