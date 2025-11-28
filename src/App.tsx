import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    console.log("🚀 App initialized - All components in one file");

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Progress from 0 to 1 over 2 viewport heights
      const progress = Math.min(scrollY / (windowHeight * 2), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative">
      <HeroSection scrollProgress={scrollProgress} />
      <SectionTwo />
      <MiddleSection />
    </div>
  );
}

// ============ HERO SECTION ============
function HeroSection({ scrollProgress }: { scrollProgress: number }) {
  useEffect(() => {
    console.log("🎬 HeroSection mounted");
  }, []);

  return (
    <section className="w-full min-h-[150vh] bg-[#3A1F16] relative z-10">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 overflow-hidden z-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-32 z-20"
          style={{
            opacity: scrollProgress < 0.3 ? 1 : Math.max(0, 1 - (scrollProgress - 0.3) * 3),
            transform: `scale(${1 - scrollProgress * 0.2})`,
          }}
        >
          <svg width="180" height="90" viewBox="0 0 180 90" fill="none">
            <rect x="75" y="5" width="30" height="30" rx="2" fill="#E8D5C4" />
            <rect x="32" y="20" width="30" height="30" rx="2" fill="#E8D5C4" transform="rotate(-30 45 40)" />
            <rect x="118" y="20" width="30" height="30" rx="2" fill="#E8D5C4" transform="rotate(30 135 40)" />
            <rect x="10" y="55" width="30" height="30" rx="2" fill="#E8D5C4" />
            <rect x="75" y="55" width="30" height="30" rx="2" fill="#E8D5C4" />
            <rect x="140" y="55" width="30" height="30" rx="2" fill="#E8D5C4" />
          </svg>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="text-center text-white text-5xl md:text-6xl lg:text-7xl font-serif max-w-6xl leading-tight z-20 px-8"
          style={{
            opacity: scrollProgress < 0.2 ? 1 : Math.max(0, 1 - (scrollProgress - 0.2) * 2),
            filter: `blur(${scrollProgress > 0.3 ? (scrollProgress - 0.3) * 20 : 0}px)`,
            transform: `translateY(${scrollProgress * 30}px)`,
            fontWeight: 300,
          }}
        >
          The first media company crafted for the digital first generation.
        </motion.h1>
      </div>
    </section>
  );
}

// ============ FLOATING BOTTLES (Transform from icon to bottles) ============
function FloatingBottles({ scrollProgress }: { scrollProgress: number }) {
  useEffect(() => {
    console.log("🍾 FloatingBottles component mounted!");
  }, []);
  
  useEffect(() => {
    console.log("🍾 Scroll progress:", (scrollProgress * 100).toFixed(0) + "%");
  }, [scrollProgress]);

  // Define 6 bottles matching the 6 icon squares
  // Icon is at center of first viewport (50vh)
  const bottles = [
    { 
      startX: 40, startY: 40, // Icon center
      endX: 15, endY: 158, // SectionTwo top-left (100vh + 58vh)
      image: "/bottle1.jpg",
      rotation: -30
    },
    { 
      startX: 30, startY: 30,
      endX: 70, endY: 158,
      image: "/bottle2.jpg",
      rotation: 30
    },
    { 
      startX: 30, startY: 30,
      endX: 8, endY: 190, // SectionTwo middle-left
      image: "/bottle3.jpg",
      rotation: 20
    },
    { 
      startX: 30, startY: 30,
      endX: 75, endY: 190,
      image: "/bottle4.jpg",
      rotation: -20
    },
    { 
      startX: 30, startY: 30,
      endX: 18, endY: 225, // SectionTwo bottom-left
      image: "/bottle5.jpg",
      rotation: -45
    },
    { 
      startX: 30, startY: 30,
      endX: 78, endY: 225,
      image: "/bottle6.jpg",
      rotation: 45
    },
  ];

  return (
    <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-[9999] border-4 border-yellow-400" style={{ minHeight: '300vh' }}>
      <div className="absolute top-2 left-2 bg-yellow-300 text-black px-2 py-1 text-xs z-[10000]">
        Scroll: {(scrollProgress * 100).toFixed(0)}% | Bottles: {bottles.length}
      </div>
      
      {bottles.map((bottle, index) => {
        // Start animation at 30% scroll, complete by 80%
        const animProgress = Math.max(0, Math.min((scrollProgress - 0.3) / 0.5, 1));
        
        // Interpolate position
        const currentX = bottle.startX + (bottle.endX - bottle.startX) * animProgress;
        const currentY = bottle.startY + (bottle.endY - bottle.startY) * animProgress;
        
        // Size: ALWAYS 120px FOR DEBUG
        const size = 120; // 30 + (160 - 30) * animProgress;
        
        // Opacity - ALWAYS VISIBLE FOR DEBUG
        const opacity = 1;
        
        // Rotation
        const rotateY = bottle.rotation * animProgress;
        const rotateZ = 360 * animProgress;

        console.log(`Bottle ${index + 1}: pos=${currentX.toFixed(0)}%,${currentY.toFixed(0)}vh, size=${size}px`);

        return (
          <div
            key={index}
            className="absolute border-4 border-green-500 bg-blue-500"
            style={{
              left: `${20 + index * 10}%`, // Spread them horizontally
              top: `200px`, // Fixed position at top
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              transform: `translate(-50%, 0)`,
              zIndex: 10000,
            }}
          >
            <div className="absolute top-0 left-0 bg-red-500 text-white text-sm px-2 py-1 z-[10001]">
              B{index + 1}
            </div>
            <img
              src={bottle.image}
              alt={`Bottle ${index + 1}`}
              className="w-full h-full object-contain"
              onLoad={() => console.log(`✅ Bottle ${index + 1} loaded`)}
              onError={() => console.error(`❌ Bottle ${index + 1} FAILED`)}
            />
          </div>
        );
      })}
    </div>
  );
}

// ============ SECTION TWO ============
function SectionTwo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const bottles = [
    { startTop: "-100vh", startLeft: "50%", endTop: "10%", endLeft: "15%", image: "/bottle1.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "10%", endLeft: "65%", image: "/bottle2.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "50%", endLeft: "5%", image: "/bottle3.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "50%", endLeft: "75%", image: "/bottle4.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "85%", endLeft: "15%", image: "/bottle5.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "85%", endLeft: "65%", image: "/bottle6.jpg" },
  ];

  return (
    <section className="w-full bg-[#3A1F16] relative min-h-screen flex items-center justify-center py-20">
      {/* Bottles flying from icon */}
      {bottles.map((bottle, i) => (
        <motion.div
          key={i}
          initial={{ 
            top: bottle.startTop,
            left: bottle.startLeft,
            scale: 0.2,
            opacity: 0,
            rotateY: -360
          }}
          animate={isInView ? { 
            top: bottle.endTop,
            left: bottle.endLeft,
            scale: 1,
            opacity: 1,
            rotateY: 0
          } : {}}
          transition={{ duration: 1.5, delay: i * 0.15, ease: [0.34, 1.56, 0.64, 1] }}
          className="absolute w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44"
          style={{
            transform: "translate(-50%, -50%)",
          }}
        >
          <img
            src={bottle.image}
            alt={`Bottle ${i + 1}`}
            className="w-full h-full object-contain"
            style={{ filter: "drop-shadow(0 15px 35px rgba(0,0,0,0.6))" }}
          />
        </motion.div>
      ))}
      
      <div ref={ref} className="text-center px-8 max-w-4xl relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-white text-3xl md:text-5xl lg:text-6xl font-serif mb-6"
          style={{ fontWeight: 300 }}
        >
          Where innovation meets precision.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl mx-auto"
        >
          Symphonia unites visionary thinkers, creative architects, and analytical experts,<br />
          collaborating seamlessly to transform challenges into opportunities.<br />
          Together, we deliver tailored solutions that drive impact<br />
          and inspire growth.
        </motion.p>
      </div>
    </section>
  );
}

// ============ MIDDLE SECTION ============
function MiddleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section className="w-full min-h-screen bg-[#E7D0C0] flex items-center justify-center">
      <div ref={ref} className="text-center px-6 max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[#3A1F16] text-5xl md:text-7xl lg:text-8xl font-serif"
          style={{ fontWeight: 300 }}
        >
          Your next section goes here.
        </motion.h2>
      </div>
    </section>
  );
}

export default App;
