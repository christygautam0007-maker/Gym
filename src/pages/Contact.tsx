import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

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
            Direct <span className="text-brand-red">Contact</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Ready to push your limits? Connect with our team and let's build your legacy together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-gray border border-white/5 overflow-hidden flex flex-col lg:flex-row">
            
            {/* Info Panel */}
            <div className="lg:w-1/3 bg-brand-red p-12 md:p-16 flex flex-col justify-between text-white">
              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-8">Base of Operations</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <MapPin className="shrink-0 mt-1" size={24} />
                       <p className="font-light tracking-wide">123 Fitness Ave, Iron District<br />New York, NY 10001</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <Phone className="shrink-0" size={24} />
                       <p className="font-light tracking-wide">+1 (555) 000-POWER</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <Mail className="shrink-0" size={24} />
                       <p className="font-light tracking-wide">join@powerfitgym.com</p>
                    </div>
                  </div>
                </div>

                <div>
                   <h3 className="text-xl font-display font-black uppercase tracking-tight mb-6">Social Intelligence</h3>
                   <div className="flex space-x-6">
                      <Facebook className="hover:scale-110 transition-transform cursor-pointer" />
                      <Instagram className="hover:scale-110 transition-transform cursor-pointer" />
                      <Twitter className="hover:scale-110 transition-transform cursor-pointer" />
                      <Youtube className="hover:scale-110 transition-transform cursor-pointer" />
                   </div>
                </div>
              </div>

              {/* Decorative text */}
              <div className="hidden lg:block">
                <span className="text-white/10 text-9xl font-display font-black absolute -left-10 bottom-10 pointer-events-none uppercase">Power</span>
              </div>
            </div>

            {/* Form Panel */}
            <div className="lg:flex-1 p-12 md:p-16 relative">
              <h3 className="text-3xl font-display font-black uppercase tracking-tighter mb-8">Mission Inquiry</h3>
              
              {submitted ? (
                <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-red/10 border border-brand-red/30 p-10 text-center space-y-4"
                >
                  <Send className="mx-auto text-brand-red scale-150 mb-6" />
                  <h4 className="text-2xl font-display font-bold uppercase">Transmission Received</h4>
                  <p className="text-gray-400 font-light">One of our head coaches will contact you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Full Name</label>
                       <input 
                        type="text" 
                        required
                        className="w-full bg-brand-black/50 border border-white/10 p-4 font-light focus:outline-none focus:border-brand-red transition-colors"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Email Address</label>
                       <input 
                        type="email" 
                        required
                        className="w-full bg-brand-black/50 border border-white/10 p-4 font-light focus:outline-none focus:border-brand-red transition-colors"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Message / Goal</label>
                     <textarea 
                      required
                      rows={6}
                      className="w-full bg-brand-black/50 border border-white/10 p-4 font-light focus:outline-none focus:border-brand-red transition-colors resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="bg-brand-red hover:bg-brand-red-light text-white px-12 py-5 font-black uppercase tracking-widest text-xs transition-all w-full md:w-auto"
                  >
                    Send Transmission
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-brand-gray relative">
         <div className="absolute inset-0 grayscale opacity-40">
           {/* In a real scenario, this would be an actual Google Maps Iframe */}
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1652112345678!5m2!1sen!2sus" 
            className="w-full h-full border-0" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
           ></iframe>
         </div>
         <div className="absolute inset-0 bg-brand-red/10 pointer-events-none"></div>
         <div className="relative z-10 h-full flex flex-col items-center justify-center p-4">
            <div className="bg-brand-black/90 p-8 border border-white/10 text-center">
               <MapPin className="text-brand-red mx-auto mb-4" size={32} />
               <p className="font-display font-black uppercase tracking-widest">Base coordinates</p>
               <p className="text-gray-400 text-sm mt-2">New York, NY 10001</p>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;
