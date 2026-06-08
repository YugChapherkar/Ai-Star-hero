import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function HeroContent() {
  return (
    <div className="relative z-20 flex flex-col items-center text-center px-4 w-full pt-32 lg:pt-[15vh]">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl sm:text-5xl lg:text-[76px] leading-[1.05] font-light max-w-[900px] tracking-tight"
      >
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
          When intelligence reaches
        </span>
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/80 to-white/40">
          to instinct, the future takes shape
        </span>
      </motion.h1>
      
      <motion.button 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="group relative mt-10 sm:mt-16 flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-sm sm:text-base font-medium transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] duration-500 ease-out overflow-hidden"
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer" />
        <span className="relative">See it in action</span>
        <ArrowRight className="relative w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
      </motion.button>
    </div>
  );
}
