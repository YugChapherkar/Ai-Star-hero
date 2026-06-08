import { motion } from 'motion/react';
import robotHandImg from '../assets/images/robot_hand_1780318306071.png';
import humanHandImg from '../assets/images/human_hand_1780318323744.png';

export function HeroVisuals() {
  return (
    <div className="relative w-full flex-grow max-h-[60vh] flex items-center justify-center -mt-8 sm:-mt-12 overflow-visible">
      {/* Left Robot Hand */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0, y: [0, 15, 0] }}
        transition={{ 
          opacity: { duration: 1.5, delay: 0.2, ease: "easeOut" },
          x: { duration: 1.5, delay: 0.2, ease: "easeOut" },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute left-[-20%] sm:left-[-10%] lg:left-[0%] top-1/2 -translate-y-1/2 w-[250px] sm:w-[500px] lg:w-[600px] z-10 pointer-events-none opacity-80 mix-blend-screen rotate-[15deg]"
      >
        <img src={robotHandImg} alt="Robotic dot matrix hand" className="w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]" />
      </motion.div>

      {/* Right Human Hand */}
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0, y: [0, -15, 0] }}
        transition={{ 
          opacity: { duration: 1.5, delay: 0.3, ease: "easeOut" },
          x: { duration: 1.5, delay: 0.3, ease: "easeOut" },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute right-[-20%] sm:right-[-10%] lg:right-[0%] top-1/2 -translate-y-1/2 w-[250px] sm:w-[500px] lg:w-[600px] z-10 pointer-events-none opacity-80 mix-blend-screen -rotate-[5deg]"
      >
        <img src={humanHandImg} alt="Human dot matrix hand" className="w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]" />
      </motion.div>

      {/* Center Image Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{ 
          opacity: { duration: 1.5, delay: 0.5, ease: "easeOut" },
          scale: { duration: 1.5, delay: 0.5, ease: "easeOut" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
        className="relative z-20 w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] lg:w-[500px] lg:h-[500px] flex items-center justify-center mix-blend-screen"
      >
        <img 
          src="https://yugc.site/wp-content/uploads/2026/06/f265f63d0298047509a4a99fe69fca70-removebg-preview.png" 
          alt="Central Hero Visual" 
          className="w-full h-full object-contain mix-blend-lighten pointer-events-none drop-shadow-[0_0_50px_rgba(196,181,253,0.3)]"
        />
      </motion.div>
    </div>
  );
}
