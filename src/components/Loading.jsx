import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { useNavigate } from "react-router-dom";

export default function Loading() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadingTimeline = gsap.timeline();
    
    // Quick count from 1% to 100%
    loadingTimeline.to({}, {
      duration: 2.5,
      onUpdate: function() {
        const progress = Math.min(100, Math.floor(this.progress() * 100));
        setLoadingProgress(progress);
      },
      onComplete: function() {
        setLoadingProgress(100);
        // Navigate to Hero page after loading completes
        setTimeout(() => {
          navigate("/hero");
        }, 500);
      }
    });
  }, [navigate]);

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        {/* Loading Percentage */}
        <div className="text-white text-6xl md:text-8xl font-bold mb-6 font-mono tracking-tight">
          {loadingProgress}%
        </div>
        
        {/* Loading Bar Container */}
        <div className="w-64 md:w-80 h-1.5 bg-gray-800 rounded-full overflow-hidden mb-4">
          {/* Loading Bar Progress */}
          <div 
            className="h-full bg-green-400 transition-all duration-100 ease-out"
            style={{ width: `${loadingProgress}%` }}
          />
        </div>
        
        {/* Loading Text */}
        <div className="text-white text-sm tracking-widest uppercase opacity-80">
          Loading Experience...
        </div>
      </div>
    </div>
  );
}