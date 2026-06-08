import { motion } from 'motion/react';

export function Navigation() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-0 inset-x-0 z-50 px-6 sm:px-10 lg:px-12 py-8 flex items-center justify-between"
    >
      <div className="text-xl sm:text-2xl tracking-tight text-white font-medium select-none">
        aistar
      </div>

      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center bg-white/[0.03] border border-white/10 rounded-full px-2 py-2 backdrop-blur-xl shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)]">
        {['Services', 'How it works', 'AI Security', 'Integrations', 'Resources'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
            className="text-sm text-text-secondary hover:text-white transition-all px-5 py-2 rounded-full hover:bg-white/5"
          >
            {item}
          </a>
        ))}
      </div>

      <button className="hidden sm:flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        Get started
      </button>
    </motion.nav>
  );
}
