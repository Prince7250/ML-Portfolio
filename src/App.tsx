import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Scene from './components/Scene.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Projects from './components/Projects.tsx';
import Experience from './components/Experience.tsx';
import Contact from './components/Contact.tsx';
import { Navbar, Footer } from './components/Navigation.tsx';
import GlowEffect from './components/GlowEffect.tsx';

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center p-6"
    >
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-t-2 border-brand-primary"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-display font-bold text-2xl tracking-tighter">P</span>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-gray-500 font-display uppercase tracking-[0.5em] text-[10px]"
      >
        Initializing AI Workspace
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen bg-dark-bg">
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
        <>
          <div className="ambient-light top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10" />
          <div className="ambient-light bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10" />
          
          <Navbar />
          <GlowEffect />
          <Scene />
          
          <div className="relative z-10">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
          </div>

          <div className="fixed bottom-10 right-10 z-40 hidden lg:block">
            <motion.div 
              initial={{ rotate: -90, x: 20, opacity: 0 }}
              animate={{ rotate: -90, x: 0, opacity: 1 }}
              className="flex items-center gap-4 text-white/20 text-[10px] font-mono uppercase tracking-[0.4em]"
            >
              <div className="w-12 h-[1px] bg-white/10" />
              <span>System Operational</span>
            </motion.div>
          </div>
        </>
      )}
    </main>
  );
}
