import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Activity, UserCheck, Heart, Apple, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const allServices = [
    {
      title: 'Weight Training',
      icon: <Dumbbell size={48} />,
      img: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop',
      desc: 'Expert-led strength sessions using high-grade iron and tactical machines. Perfect for hypertrophy and raw power.',
      features: ['Free Weights Area', 'Mechanical Advantage Machines', 'Powerlifting Platforms', 'Strength Coaching']
    },
    {
      title: 'Cardio Training',
      icon: <Activity size={48} />,
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
      desc: 'High-intensity interval training and endurance conditioning on state-of-the-art treadmill and cycling rigs.',
      features: ['Curved Treadmills', 'Air Bikes', 'Rowing Machines', 'Heart Rate Monitoring']
    },
    {
      title: 'Personal Training',
      icon: <UserCheck size={48} />,
      img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
      desc: 'Bespoke 1-on-1 mentorship designed to eliminate plateaus and accelerate your specific body transformation.',
      features: ['Custom Workout Plans', 'Progress Tracking', 'Form Correction', 'Accountability Partner']
    },
    {
      title: 'Yoga & Zumba',
      icon: <Heart size={48} />,
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop',
      desc: 'Harmonious yoga flows for flexibility or high-energy Zumba sessions for a rhythmic fat-burning experience.',
      features: ['Hatha & Vinyasa', 'Dynamic Dance Workouts', 'Guided Meditation', 'Stretching Classes']
    },
    {
      title: 'Diet & Nutrition',
      icon: <Apple size={48} />,
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop',
      desc: 'Scientific meal planning and supplement guidance from certified nutrition specialists to fuel your performance.',
      features: ['Macros Breakdown', 'Meal Prep Guides', 'Supplement Advice', 'Metabolic Tracking']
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
            Tactical <span className="text-brand-red">Services</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Every service at PowerFit is engineered to deliver maximum output. Choose your path to dominance.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-24">
            {allServices.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
              >
                <div className="flex-1 group overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-8 left-8 bg-brand-red p-4 shadow-xl z-20">
                     {React.cloneElement(service.icon as React.ReactElement, { size: 32, className: 'text-white' })}
                  </div>
                </div>
                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-brand-red font-display font-bold uppercase tracking-[0.2em] text-xs">Section 0{idx + 1}</h2>
                    <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">{service.title}</h3>
                  </div>
                  <p className="text-gray-400 text-lg leading-relaxed font-light">
                    {service.desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-3 text-gray-500 hover:text-white transition-colors">
                        <div className="w-1.5 h-1.5 bg-brand-red rounded-full"></div>
                        <span className="font-medium text-sm lg:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-6">
                    <Link to="/contact" className="inline-flex items-center gap-2 text-brand-red font-black uppercase tracking-widest text-sm hover:translate-x-2 transition-transform">
                      Inquire About {service.title} <ChevronRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <h4 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter mb-8">Not sure where to start?</h4>
            <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">Book a free physical assessment with one of our head coaches to determine the best program for your body type.</p>
            <Link to="/contact" className="bg-brand-red text-white px-12 py-5 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-brand-black transition-all">
              Book Assessment
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
