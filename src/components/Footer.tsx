import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Dumbbell } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Mission */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Dumbbell className="text-brand-red w-8 h-8" />
              <span className="font-display font-bold text-2xl tracking-tighter uppercase">
                Power<span className="text-brand-red">Fit</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              Push your limits and transform your body with the most elite fitness community. Professional coaching, state-of-the-art equipment, and a culture of excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-brand-gray rounded-full flex items-center justify-center hover:bg-brand-red transition-all transform hover:-translate-y-1">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-brand-gray rounded-full flex items-center justify-center hover:bg-brand-red transition-all transform hover:-translate-y-1">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-brand-gray rounded-full flex items-center justify-center hover:bg-brand-red transition-all transform hover:-translate-y-1">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-brand-gray rounded-full flex items-center justify-center hover:bg-brand-red transition-all transform hover:-translate-y-1">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-xl uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Membership', 'Trainers', 'Gallery'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-brand-red transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-2 h-0.5 bg-brand-red mr-0 group-hover:mr-2 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-xl uppercase tracking-wider mb-6">Our Services</h3>
            <ul className="space-y-4">
              {['Weight Training', 'Cardio Training', 'Personal Training', 'Yoga & Zumba', 'Diet Guidance'].map((item) => (
                <li key={item}>
                  <span className="text-gray-400 hover:text-brand-red transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-xl uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="text-brand-red shrink-0" size={20} />
                <span>123 Fitness Ave, Iron District<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="text-brand-red shrink-0" size={20} />
                <span>+1 (555) 000-POWER</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="text-brand-red shrink-0" size={20} />
                <span>join@powerfitgym.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} PowerFit Gym. All Rights Reserved. Built for champions.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
