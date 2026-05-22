import { motion } from 'motion/react';
import { Award, Trophy, GraduationCap, Star } from 'lucide-react';

const achievements = [
  {
    title: 'Coding Marathon Winner',
    place: 'University Level',
    date: '2025',
    icon: Trophy,
    color: 'text-yellow-400',
    description: 'Secured top rank in 24-hour non-stop competitive programming challenge.'
  },
  {
    title: 'AI Learning Journey',
    place: 'Self-Paced Research',
    date: '2024 - Present',
    icon: Star,
    color: 'text-blue-400',
    description: 'Completed advanced neural networks and deep learning certifications.'
  },
  {
    title: 'Hackathon Finalist',
    place: 'TechFest India',
    date: '2024',
    icon: Award,
    color: 'text-purple-400',
    description: 'Developed a prototype for decentralized student verified voting system.'
  },
  {
    title: 'CSE Merit Scholar',
    place: 'Academic Excellence',
    date: '2023 - 2026',
    icon: GraduationCap,
    color: 'text-green-400',
    description: 'Maintained top 5% GPA across all semesters of engineering study.'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/5">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tight">
              Growth & <span className="text-brand-primary">Impact</span>
            </h2>
            <p className="text-gray-500 max-w-xl">
              Tracking the milestones of my technical evolution and academic contributions.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <span className="block text-4xl font-bold text-white">4.0</span>
              <span className="text-gray-500 text-xs uppercase tracking-widest font-semibold">Active GPA</span>
            </div>
            <div className="text-right">
              <span className="block text-4xl font-bold text-white">12+</span>
              <span className="text-gray-500 text-xs uppercase tracking-widest font-semibold">Major Projects</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 border-l border-white/10 group"
            >
              <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-brand-primary group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(14,165,233,0.8)]" />
              
              <div className="space-y-4 pt-1">
                <item.icon className={`w-8 h-8 ${item.color} mb-2`} />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-brand-primary/60 text-xs font-semibold uppercase mt-1">
                    {item.place} • {item.date}
                  </p>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
