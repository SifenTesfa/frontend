import { useEffect, useRef } from "react";
import video2 from "../assets/video2.mp4";
import img4 from "../assets/image4.png";
import img5 from "../assets/image5.png";
import img6 from "../assets/image6.png";
import img7 from "../assets/image7.png";
import img8 from "../assets/image8.png";
import img9 from "../assets/image9.png";
import img10 from "../assets/image10.png";

export default function ProfileCarousel() {
  const containerRef = useRef(null);

  useEffect(() => {}, []);

  const images = [img4, img5, img6, img7, img8, img9, img10];

  return (
    <section
      ref={containerRef}
      className="relative w-screen h-screen overflow-hidden text-white flex items-center justify-center bg-black bg-center bg-no-repeat"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-70"
      >
        <source src={video2} type="video/mp4" />
      </video>

      {/* TEXT - CENTERED */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <div className="relative  z-20">
          <h1
            className="glow-text font-bold tracking-widest text-white drop-shadow-[0_0_15px_rgba(0,255,150,0.4)]"
            style={{ textTransform: "uppercase", lineHeight: "1.1" }}
          >
            <span className="block text-sm md:text-base lg:text-lg mb-1 tracking-widest text-green-50 glow-text">
              THE HALL OF
            </span>
            <span className="block text-2xl md:text-3xl lg:text-3xl mt-1">ZERO LIMITS</span>
          </h1>
        </div>
      </div>

      {/* IMAGE SLIDER */}
      <div
        className="absolute bottom-6 w-full flex overflow-x-scroll gap-4 p-4 z-20 scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative min-w-[200px] h-[450px] rounded-xl snap-center transform transition-all duration-500 opacity-0 animate-slideDown hover:scale-110 active:scale-125 cursor-pointer"
          >
            <img
              src={img}
              alt={`slide-${i}`}
              className="w-full h-full object-cover rounded-xl"
            />

            <div className="absolute inset-0 bg-green-500/25 rounded-xl pointer-events-none"></div>

            <div className="absolute bottom-0 left-0 w-full p-3 text-white bg-black/40 backdrop-blur-sm rounded-b-xl">
              <h3 className="text-sm font-bold">Chadwick Boseman {i + 1}</h3>
              <p className="text-xs opacity-90">This is the description of image {i + 1}.</p>
            </div>
          </div>
        ))}
      </div>

      {/* ANIMATION STYLES */}
      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-40px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 1s ease forwards;
        }
      `}</style>
    </section>
  );
}