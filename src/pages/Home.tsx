import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, Users, Dumbbell, Award, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const fadeInUp = {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6 }
  };

  const services = [
    { title: 'Weight Training', icon: <Dumbbell />, desc: 'Build power and elite muscle definition with expert-led training.' },
    { title: 'Cardio Elite', icon: <Play />, desc: 'High-intensity sessions designed to incinerate fat and boost endurance.' },
    { title: 'Personalized Coaching', icon: <Users />, desc: '1-on-1 mentorship to crush your specific fitness objectives.' },
  ];

  const testimonials = [
    { name: 'Alex Johnson', role: 'Champion Member', quote: 'PowerFit transformed my life. The trainers are world-class and the atmosphere is electric.' },
    { name: 'Sarah Miller', role: 'Athletic Member', quote: 'Best gym in the city. The community keeps me motivated and the equipment is top-notch.' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-4">Elevate Performance</h2>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase leading-[0.9] mb-8 tracking-tighter">
              Transform Your <br />
              <span className="text-brand-red inline-block transform -rotate-1 italic">Body & Life</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Join the elite fitness sanctuary designed for those who refuse to settle. Professional coaching, state-of-the-art intensity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/plans" 
                className="bg-brand-red hover:bg-brand-red-light text-white px-10 py-5 rounded-none font-black uppercase text-sm tracking-widest transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                Join the Elite Now <ChevronRight size={18} />
              </Link>
              <Link 
                to="/services" 
                className="border-2 border-white/20 hover:border-brand-red px-10 py-5 rounded-none font-black uppercase text-sm tracking-widest transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Hero Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand-red to-transparent"></div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-gray border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { val: '15k+', label: 'Happy Members' },
              { val: '50+', label: 'Elite Trainers' },
              { val: '120+', label: 'Daily Classes' },
              { val: '15+', label: 'Years Experience' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-black text-brand-red mb-2">{stat.val}</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-32 relative bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-4">The Power Experience</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">Engineered for Results</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-brand-gray p-10 border border-white/5 hover:border-brand-red/50 transition-all group relative overflow-hidden"
              >
                <div className="text-brand-red mb-6 transform group-hover:scale-110 transition-transform">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 40 })}
                </div>
                <h4 className="text-2xl font-display font-black uppercase mb-4 tracking-tight">{item.title}</h4>
                <p className="text-gray-400 mb-8 leading-relaxed font-light">{item.desc}</p>
                <Link to="/services" className="text-brand-red font-bold uppercase text-xs tracking-widest hover:text-white transition-colors flex items-center gap-2">
                  Learn More <ChevronRight size={14} />
                </Link>
                {/* Decorative background number */}
                <div className="absolute -bottom-10 -right-10 text-9xl font-display font-black text-white/[0.02] pointer-events-none uppercase">
                  {idx + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image Section */}
      <section className="py-20 bg-brand-black">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[600px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c64b52d2?q=80&w=2070&auto=format&fit=crop" 
              alt="Training" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="bg-brand-red p-12 md:p-24 flex flex-col justify-center">
            <h2 className="text-white font-display font-bold uppercase tracking-[0.3em] text-sm mb-6">Our DNA</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8 leading-tight">Elite Atmosphere, Pure Motivation.</h3>
            <p className="text-white/80 text-lg mb-10 font-light leading-relaxed">
              We don't just provide equipment; we provide the catalyst for change. Our facility is meticulously designed to push your limits every single day.
            </p>
            <Link to="/about" className="bg-brand-black text-white px-10 py-5 self-start font-black uppercase text-sm tracking-widest hover:bg-white hover:text-brand-black transition-all">
              Discover Our Roots
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-4">Elite Success</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">Member Stories</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-gray p-12 border-l-4 border-brand-red flex flex-col justify-between"
              >
                <div>
                  <Quote className="text-brand-red mb-8 opacity-20" size={48} />
                  <p className="text-xl md:text-2xl text-gray-300 italic mb-10 leading-relaxed font-light">"{t.quote}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center font-black">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-display font-bold uppercase tracking-widest text-sm">{t.name}</h5>
                    <p className="text-[10px] uppercase tracking-widest text-brand-red">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Trainers CTA */}
      <section className="py-32 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.3em] text-sm mb-8">Ready to Start?</h2>
          <h3 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-12">Train with the Best.</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/trainers" className="bg-brand-red hover:bg-brand-red-light text-white px-12 py-5 rounded-none font-black uppercase text-sm tracking-widest transition-all">
              Meet Our Squad
            </Link>
            <Link to="/plans" className="bg-transparent border-2 border-white text-white px-12 py-5 rounded-none font-black uppercase text-sm tracking-widest hover:bg-white hover:text-brand-black transition-all">
              View Memberships
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
