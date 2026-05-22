import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 lg:px-20 bg-black/20 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Let&apos;s build the <span className="text-brand-primary">Future</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md">
                Interested in collaborating on a project or just want to chat about AI? Drop me a message.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="p-4 glass-panel bg-brand-primary/5 border-brand-primary/20 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Email</p>
                  <p className="text-white text-lg font-semibold">agrawalprince115@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="p-4 glass-panel bg-brand-secondary/5 border-brand-secondary/20 text-brand-secondary group-hover:bg-brand-secondary group-hover:text-white transition-all">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">LinkedIn</p>
                  <p className="text-white text-lg font-semibold">prince-agrawal-ai</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="p-4 glass-panel bg-white/5 border-white/10 text-white group-hover:bg-white group-hover:text-black transition-all">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">GitHub</p>
                  <p className="text-white text-lg font-semibold">@prince-agrawal</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 lg:p-12 border-white/5 bg-white/5 backdrop-blur-2xl"
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">First Name</label>
                <input 
                  type="text" 
                  placeholder="Prince"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">Last Name</label>
                <input 
                  type="text" 
                  placeholder="Agrawal"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">Email Address</label>
                <input 
                  type="email" 
                  placeholder="hello@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-gray-500">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Hey Prince, I'm impressed by your AI/ML projects..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 transition-all resize-none"
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="md:col-span-2 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
