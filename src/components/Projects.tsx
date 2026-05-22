import { motion } from 'motion/react';
import { Github, ExternalLink, Shield, Activity, Share2 } from 'lucide-react';

const projects = [
  {
    title: 'Fake News Detection System',
    description: 'An AI-powered system that analyzes news sources and content to identify potential misinformation using NLP techniques.',
    tech: ['Python', 'Scikit-learn', 'NLP', 'React'],
    github: '#',
    demo: 'https://huggingface.co/spaces/Prince7250/crop-disease-detection',
    icon: Share2,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Hospital Security Facial Recognition',
    description: 'A high-stakes security implementation using facial recognition to monitor restricted hospital areas and patient access.',
    tech: ['OpenCV', 'FaceNet', 'Python', 'Firebase'],
    github: '#',
    demo: '#',
    icon: Shield,
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    title: 'Smart Health Monitoring',
    description: 'A facial expression analysis tool that monitors patient well-being and pain levels through real-time emotion detection.',
    tech: ['TensorFlow', 'Deep Learning', 'PyTorch', 'IoT'],
    github: '#',
    demo: '#',
    icon: Activity,
    gradient: 'from-orange-500 to-rose-500'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-8 lg:px-20 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-technical">[ Laboratory / Neural Labs ]</p>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter">Laboratory</h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm">
            Exploratory development in NLP, Computer Vision, and Neural Systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-panel overflow-hidden flex flex-col h-full bg-white/5 border-white/10 hover:border-brand-primary/50 transition-all duration-500"
            >
              <div className="p-8 pb-0">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 glass-panel border-white/5 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                     <project.icon className="w-6 h-6" />
                   </div>
                   <span className="text-[10px] font-mono text-brand-secondary">STABLE_V1.0</span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/40 leading-relaxed text-xs h-12 line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="p-8 pt-6 mt-auto space-y-6">
                <div className="flex flex-wrap gap-1">
                  {project.tech.map(t => (
                    <span key={t} className="text-[9px] font-mono px-2 py-0.5 bg-white/5 text-white/40 uppercase tracking-tighter">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 glass-panel border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:bg-white/10 text-center transition-all"
                  >
                    REPOSITORY
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest text-center rounded-xl hover:bg-blue-500 shadow-lg shadow-brand-primary/20 transition-all"
                  >
                    EXECUTE
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
