import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin, Trophy, Star, Award } from 'lucide-react';

const Trainers = () => {
  const trainers = [
    {
      name: 'Marcus Vane',
      role: 'Head of Strength',
      specialty: 'Powerlifting & Hypertrophy',
      exp: '12 Years',
      img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop',
      bio: 'Former Olympic lifter focused on raw power and functional strength biomechanics.'
    },
    {
      name: 'Elena Rossi',
      role: 'Elite Coach',
      specialty: 'Functional Training & Yoga',
      exp: '8 Years',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop',
      bio: 'Specialist in mobility, core stability, and mindfulness for high-stress performers.'
    },
    {
      name: 'Drake Sterling',
      role: 'Conditioning Lead',
      specialty: 'HIIT & Endurance',
      exp: '10 Years',
      img: 'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1974&auto=format&fit=crop',
      bio: 'Ex-Military physical instructor specializing in metabolic conditioning and mental grit.'
    },
    {
      name: 'Aria Chen',
      role: 'Nutrition Specialist',
      specialty: 'Metabolic Optimization',
      exp: '7 Years',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8df11?q=80&w=1974&auto=format&fit=crop',
      bio: 'Certified dietician helping athletes fuel their transformation with data-driven nutrition.'
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-brand-black">
      {/* Header */}
      <section className="py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1 
             initial={{ y: 30, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter mb-6"
          >
            The Elite <span className="text-brand-red">Squad</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Meet the architects of transformation. Our trainers are athletes, mentors, and masters of their craft.
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {trainers.map((trainer, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative mb-8 overflow-hidden aspect-[3/4] bg-brand-gray">
                  <img 
                    src={trainer.img} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60"></div>
                  
                  {/* Hover Social Overlay */}
                  <div className="absolute bottom-6 left-6 flex space-x-2 translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                    <a href="#" className="w-8 h-8 bg-brand-red flex items-center justify-center hover:bg-white hover:text-brand-red transition-colors">
                      <Instagram size={14} />
                    </a>
                    <a href="#" className="w-8 h-8 bg-brand-red flex items-center justify-center hover:bg-white hover:text-brand-red transition-colors">
                      <Twitter size={14} />
                    </a>
                    <a href="#" className="w-8 h-8 bg-brand-red flex items-center justify-center hover:bg-white hover:text-brand-red transition-colors">
                      <Linkedin size={14} />
                    </a>
                  </div>
                </div>

                <div className="space-y-2 text-center md:text-left">
                  <p className="text-brand-red font-display font-bold uppercase tracking-[0.2em] text-[10px]">
                    {trainer.role} • {trainer.exp} EXP
                  </p>
                  <h3 className="text-3xl font-display font-black uppercase tracking-tight group-hover:text-brand-red transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">
                    {trainer.specialty}
                  </p>
                  <p className="text-gray-400 text-sm font-light leading-relaxed pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {trainer.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Certifications */}
      <section className="py-20 bg-brand-gray border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
           <div className="flex items-center gap-2">
             <Trophy size={40} />
             <span className="font-display font-black uppercase text-xl">NASM Certified</span>
           </div>
           <div className="flex items-center gap-2">
             <Star size={40} />
             <span className="font-display font-black uppercase text-xl">Elite Athletics</span>
           </div>
           <div className="flex items-center gap-2">
             <Award size={40} />
             <span className="font-display font-black uppercase text-xl">Pro-League Body</span>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;
