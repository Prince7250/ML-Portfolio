import { motion } from 'motion/react';
import { Code2, Brain, Rocket, Terminal, Cpu, Database, Layout, Github, Monitor } from 'lucide-react';

const skills = [
  { name: 'C++', icon: Code2, color: 'text-blue-400' },
  { name: 'Java', icon: Terminal, color: 'text-red-400' },
  { name: 'HTML/CSS', icon: Layout, color: 'text-orange-400' },
  { name: 'JavaScript', icon: Code2, color: 'text-yellow-400' },
  { name: 'React', icon: Rocket, color: 'text-cyan-400' },
  { name: 'AI/ML Basics', icon: Brain, color: 'text-purple-400' },
  { name: 'Embedded Systems', icon: Cpu, color: 'text-green-400' },
  { name: 'GitHub', icon: Github, color: 'text-white' },
  { name: 'VS Code', icon: Monitor, color: 'text-blue-500' },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 lg:px-20 relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8 glass-panel p-8 lg:p-12"
        >
          <div className="space-y-2">
            <p className="text-technical">[ Current Status: CSE Student ]</p>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Prince<br/><span className="text-brand-primary">Agrawal</span>
            </h2>
          </div>

          <p className="text-white/60 text-sm lg:text-base leading-relaxed">
            Aspiring AI/ML Developer dedicated to building intelligent and futuristic digital experiences that solve real-world problems. Specialized in bridging the gap between hardware and software through AI-driven solutions.
          </p>

          <p className="text-white/60 text-sm lg:text-base leading-relaxed">
            From developing facial recognition systems for healthcare to building robust web applications, I focus on creating polished, user-centric experiences with a futuristic edge.
          </p>

          <div className="flex gap-4 pt-4">
            <motion.a 
              href="#projects"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 btn-primary text-center"
            >
              VIEW PROJECTS
            </motion.a>
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 btn-secondary text-center"
            >
              CONTACT ME
            </motion.a>
          </div>
        </motion.div>

        {/* Capabilities & Skills */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8"
          >
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-6">Core Capabilities</h3>
            <div className="space-y-6">
              {[
                { name: 'Machine Learning', score: '85%', color: 'bg-blue-500' },
                { name: 'Full-Stack Dev', score: '90%', color: 'bg-emerald-500' },
                { name: 'Computer Vision', score: '80%', color: 'bg-indigo-500' },
              ].map(cap => (
                <div key={cap.name}>
                  <div className="flex justify-between text-[10px] mb-2 font-mono">
                    <span className="text-white/80 uppercase">{cap.name}</span>
                    <span className="text-blue-400">{cap.score}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: cap.score }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full ${cap.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-3 gap-3 mt-10">
              {skills.map((lang, idx) => (
                <motion.div 
                  key={lang.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * idx, duration: 0.5 }}
                  whileHover={{ 
                    y: -5,
                    backgroundColor: "rgba(37, 99, 235, 0.1)",
                    borderColor: "rgba(37, 99, 235, 0.3)"
                  }}
                  className="aspect-square bg-white/5 rounded-lg border border-white/5 flex flex-col items-center justify-center p-2 group transition-all duration-300"
                >
                  <lang.icon className={`w-5 h-5 ${lang.color} opacity-80 group-hover:opacity-100 transition-opacity mb-2`} />
                  <span className="text-[10px] font-mono text-white/40 group-hover:text-white transition-colors">{lang.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-panel p-6 border-brand-primary/20 backdrop-blur-md">
              <h4 className="text-white/40 text-[10px] font-mono uppercase mb-2">Education</h4>
              <p className="text-white font-bold text-sm">B.Tech in CSE</p>
              <p className="text-brand-primary text-[10px] uppercase mt-1">Honors in AI/ML</p>
            </div>
            <div className="glass-panel p-6 border-brand-secondary/20 backdrop-blur-md">
              <h4 className="text-white/40 text-[10px] font-mono uppercase mb-2">Daily Streak</h4>
              <p className="text-white font-bold text-sm">142 Days</p>
              <p className="text-brand-secondary text-[10px] uppercase mt-1">GitHub Activity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
