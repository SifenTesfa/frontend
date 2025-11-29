import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import spriteLogoTop from "../assets/image2.png"
import wakandaLogoTop from "../assets/image3.png"
import video1 from "../assets/video1.mp4"

export default function Hero() {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline();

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
        {/* The video element must be inside the section */}
        <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="
                absolute inset-0 
                w-full h-full 
                object-cover 
                z-0 opacity-70
            "
        >
            <source src={video1} type="video/mp4" />
            Your browser does not support the video tag.
        </video>
    
      <button
        aria-label="Open accessible version"
        className="absolute top-8 right-8 z-30 rounded-lg border-2 border-white/70 bg-black/50 px-4 py-2 text-sm tracking-widest text-white hover:border-green-400 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400"
      >
       Accessible version &rsaquo;&rsaquo;
      </button>
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 md:gap-2 z-30 top-14">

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
      <div className="relative z-20 text-center mt-14 px-3 max-w-[1400px]">

        <h1
          className="hero-title glow-text font-bold tracking-tight leading-[0.85] text-[3.25rem] md:text-[5.5rem] lg:text-[8.5rem] drop-shadow-[0_10px_40px_rgba(0,255,150,0.12)]"
          style={{ textTransform: "uppercase" }}
        >
          <div className="relative inline-block mx-auto mt-8">
            <span
              className="absolute -left-8 -top-6 md:-left-16 md:-top-10 lg:-left-14 lg:top-0 text-[0.65rem] md:text-[0.95rem] lg:text-[1.2rem] tracking-widest text-green-50 glow-text font-ilroy"
              aria-hidden
            >
              THE
            </span>

            <span
              className="block text-center font-cinzel tracking-[0.12em] md:tracking-[0.18em] lg:tracking-[0.08em] font-semibold text-[3.5rem] md:text-[12rem] lg:text-[7rem] leading-[0.78] text-white drop-shadow-[0_12px_48px_rgba(0,255,140,0.12)]"
              style={{ textTransform: "uppercase" }}
            >
              HALL
            </span>

            <span
              className="absolute -right-8 -top-6 md:-right-16 md:-top-10 lg:-right-9 lg:top-17 text-[0.65rem] md:text-[0.95rem] lg:text-[1.2rem] tracking-widest text-green-50 glow-text font-ilroy"
              aria-hidden
            >
              OF
            </span>

            
          </div>
          <span className="text-white block -mt-2 ">
            <span
              className="block text-[4.2rem] md:text-[9rem] lg:text-[7rem] "
              style={{
                letterSpacing: "-0.02em",
                lineHeight: 0.9,
              }}
            >
              <p className="tracking-[0.12em] font-ilroy md:tracking-[0.18em] lg:tracking-[0.05em]">ZERO LIMITS</p>
            </span>
          </span>
        </h1>

       <p
       className="hero-subtitle  bg-green-400/15   mt-6 text-white font-semibold tracking-[0.4em] ]"
        style={{
            
              fontSize: "1rem", 
              textTransform: "uppercase",
          }}
  >
       EXPLORE NEW PATHS. 
            <span className="block mt-1">
                FIND YOUR GIFT.
            </span>
   </p>

        {/* --- ADJUSTED BUTTON STARTS HERE --- */}
        <button
          type="button"
          className="hero-btn relative mt-6 px-12 py-3 border-1 border-white bg-green-400/20 text-white rounded-lg hover:bg-green-400/30 transition-all tracking-widest inline-flex items-center justify-center gap-4"
          aria-label="Enter the hall"
          onClick={() => navigate("/profil-carousel")}
        >
          <span className="uppercase text-[0.65rem] font-bold">Enter</span>
          <span className="ml-1 text-white  font-bold">»</span>
          <span
            className="absolute inset-0 rounded-lg pointer-events-none"
            aria-hidden="true"
            style={{
              border: "2px solid rgba(110, 255, 160, 0.5)", 
            }}
          />
        </button>

      </div>
          <div className="absolute bottom-6 right-6 flex items-center justify-end gap-8 opacity-80 text-xs tracking-widest z-20">

          <img

                    src={spriteLogoTop}
          alt="Sprite Zero Sugar logo"

          className="h-6 md:h-8 lg:h-10" // Adjust size with Tailwind height utility

          />

          <img

          src={wakandaLogoTop}

          alt="Black Panther Wakanda Forever logo"

          className="h-10 md:h-12 lg:h-14" // Adjust size with Tailwind height utility

          />

          <p>© MARVEL</p>

          </div>
    </section>
  );
}