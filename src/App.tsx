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


// ============ SECTION TWO ============
function SectionTwo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const bottles = [
    { startTop: "-100vh", startLeft: "50%", endTop: "10%", endLeft: "15%", image: "/bottle1.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "10%", endLeft: "65%", image: "/bottle2.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "35%", endLeft: "5%", image: "/bottle3.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "35%", endLeft: "75%", image: "/bottle4.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "75%", endLeft: "15%", image: "/bottle5.jpg" },
    { startTop: "-100vh", startLeft: "50%", endTop: "75%", endLeft: "65%", image: "/bottle6.jpg" },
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
