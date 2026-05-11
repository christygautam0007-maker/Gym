import React from 'react';
import { motion } from 'motion/react';
import { Award, Target, Zap, Clock, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-brand-black">
      {/* Hero Header */}
      <header className="relative py-32 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
            alt="About Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter mb-6"
          >
            Evolution of <span className="text-brand-red">Iron</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Founded in 2010, PowerFit Gym began with a single mission: to create an unapologetic environment for elite physical transformation.
          </p>
        </div>
      </header>

      {/* Experience & Achievements */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-6">Our Legacy</h2>
              <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8 italic">15 Years of Excellence.</h3>
              <div className="space-y-8 text-gray-400 font-light text-lg tracking-wide leading-relaxed">
                <p>
                  Started from a small basement setup in Brooklyn, PowerFit has grown into a global standard for high-performance fitness. We've helped over 50,000 members achieve breakthroughs they never thought possible.
                </p>
                <p>
                  Our facility isn't just about the heavy weights; it's about the scientific approach we take to every repetition. We combine old-school intensity with modern sports science.
                </p>
              </div>
              <div className="mt-12 flex gap-8">
                <div className="flex flex-col">
                  <span className="text-4xl font-display font-black text-white">25+</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-red">Awards Won</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-display font-black text-white">100%</span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-red">Safety Record</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
               initial={{ x: 50, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: true }}
              className="relative"
            >
               <div className="absolute -top-10 -left-10 w-40 h-40 border-t-4 border-l-4 border-brand-red z-10 hidden md:block"></div>
               <img 
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-brand-gray border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-brand-black p-12 border border-white/5">
              <Target className="text-brand-red mb-8" size={48} />
              <h4 className="text-3xl font-display font-black uppercase mb-6 tracking-tight">Our Mission</h4>
              <p className="text-gray-400 font-light leading-relaxed text-lg">
                To provide the most intense, supportive, and scientifically-sound fitness environment that empowers individuals to shatter their perceived limits and build the best version of themselves.
              </p>
            </div>
            <div className="bg-brand-black p-12 border border-white/5">
              <Zap className="text-brand-red mb-8" size={48} />
              <h4 className="text-3xl font-display font-black uppercase mb-6 tracking-tight">Our Vision</h4>
              <p className="text-gray-400 font-light leading-relaxed text-lg">
                To be the global benchmark for athletic excellence, where every member—from beginner to elite athlete—finds the inspiration and tools required for monumental success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-4">The Discipline</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">Why Choose PowerFit?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Clock size={32} />, title: '24/7 Access', desc: 'Grind when you want. Our facilities never sleep.' },
              { icon: <ShieldCheck size={32} />, title: 'Elite Equipment', desc: 'The most advanced biomechanical machines in the industry.' },
              { icon: <Award size={32} />, title: 'Prorated Plans', desc: 'No-nonsense contracts tailored to your fitness journey.' },
            ].map((item, idx) => (
              <div key={idx} className="p-10 bg-brand-gray/50 border border-white/5 hover:bg-brand-gray transition-colors">
                 <div className="text-brand-red mb-6">{item.icon}</div>
                 <h5 className="text-xl font-display font-black uppercase mb-4 tracking-wider">{item.title}</h5>
                 <p className="text-gray-500 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
