import React from 'react';
import { motion } from 'motion/react';

const Gallery = () => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop', title: 'Power Floor', size: 'large' },
    { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop', title: 'Elite Training', size: 'small' },
    { url: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop', title: 'Heavy Iron', size: 'small' },
    { url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop', title: 'Personal Grind', size: 'medium' },
    { url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop', title: 'The Facility', size: 'large' },
    { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop', title: 'Dynamic Energy', size: 'small' },
    { url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop', title: 'Nutrition Lab', size: 'small' },
    { url: 'https://images.unsplash.com/photo-1541534741688-6078c64b52d2?q=80&w=2070&auto=format&fit=crop', title: 'Intensity', size: 'medium' },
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
            Visual <span className="text-brand-red">Vault</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Take a tour of our state-of-the-art facility and witness the intensity of PowerFit in action.
          </p>
        </div>
      </section>

      {/* Bento Grid Gallery */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[250px]">
            {images.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`relative group overflow-hidden ${
                  img.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                  img.size === 'medium' ? 'md:col-span-2 md:row-span-1' : ''
                }`}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="font-display font-black uppercase tracking-widest text-lg translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    {img.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
