import { useRef } from 'react';
import { motion } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, OrbitControls } from '@react-three/drei';
import Typewriter from 'typewriter-effect';
import { ArrowRight, Download, Send } from 'lucide-react';
import { cn } from '@/lib/utils.ts';

function Hero3D() {
  return (
    <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 h-[400px] lg:h-full">
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 1, 1]} intensity={2} />
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1, 100, 200]} scale={2.4}>
            <MeshDistortMaterial
              color="#0ea5e9"
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0}
            />
          </Sphere>
        </Float>
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 px-8 lg:px-20 overflow-hidden">
      <Hero3D />
      
      <div className="relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full glass-panel border-white/10 text-brand-primary text-[10px] font-mono tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            <span>Intelligence Core Active</span>
          </div>

          <h1 className="text-6xl lg:text-9xl font-bold leading-none tracking-tighter">
            Architecting<br/><span className="text-white/20">Scalable AI</span>
          </h1>

          <div className="text-xl lg:text-3xl text-white/50 font-mono tracking-tight min-h-[40px]">
            <Typewriter
              options={{
                strings: [
                  'AI/ML Specialist',
                  'Full Stack Systems',
                  'Neural Architect',
                  'Futuristic App Builder'
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </div>

          <p className="max-w-xl text-base text-white/40 leading-relaxed font-light">
            Building intelligent and futuristic digital experiences. Focused on bridging the gap between logic and machine through advanced neural architectures.
          </p>

          <div className="flex flex-wrap gap-4 pt-6">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary flex items-center group uppercase tracking-widest"
            >
              PROJECT ACCESS
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-secondary flex items-center uppercase tracking-widest"
            >
              INITIATE CONTACT
              <Send className="ml-2 w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-8 md:left-20 flex gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-white/20 uppercase tracking-[0.3em]">Lat: 28.6139° N</span>
          <span className="text-[10px] text-white/20 uppercase tracking-[0.3em]">Lon: 77.2090° E</span>
        </div>
      </div>
    </section>
  );
}
