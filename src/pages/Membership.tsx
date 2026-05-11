import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Star, Shield, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Membership = () => {
  const plans = [
    {
      name: 'Basic Plan',
      price: '49',
      features: [
        'All Gym Equipment Access',
        'Locker Room & Showers',
        'Free Wi-Fi',
        '24/7 Facility Access',
        'Cardio Area Access',
      ],
      notIncluded: [
        'Personal Trainer sessions',
        'Group Classes (Yoga, Zumba)',
        'Nutrition Guidance',
        'Exclusive Member Merch'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Standard Plan',
      price: '99',
      features: [
        'Everything in Basic',
        'Unlimited Group Classes',
        '1 Personal Training session/mo',
        'Sauna & Steam Access',
        'Guest Pass (1/mo)',
        'Nutrition Consultation',
      ],
      notIncluded: [
        'Daily coaching check-ins',
        'Exclusive Member Merch'
      ],
      cta: 'Join Most Popular',
      popular: true
    },
    {
      name: 'Premium Plan',
      price: '199',
      features: [
        'Everything in Standard',
        'Daily 1-on-1 Coaching Access',
        'Customized Nutrition Plan',
        'VIP Lounge Access',
        'Unlimited Guest Pass',
        'Exclusive Member Merch',
        'Monthly Recovery Therapy'
      ],
      notIncluded: [],
      cta: 'Go Unlimited',
      popular: false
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
            Membership <span className="text-brand-red">Plans</span>
          </motion.h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Invest in your most valuable asset: Yourself. Choose a plan that fuels your journey to brilliance.
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex flex-col p-10 border transition-all duration-500 ${
                  plan.popular 
                  ? 'bg-brand-gray border-brand-red shadow-2xl shadow-brand-red/10 scale-105 z-10' 
                  : 'bg-brand-black border-white/10 hover:border-brand-red/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-brand-red text-white text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-10">
                  <h3 className="text-gray-400 uppercase font-bold tracking-[0.2em] text-xs mb-4">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-display font-black text-brand-red">$</span>
                    <span className="text-6xl font-display font-black">{plan.price}</span>
                    <span className="text-gray-500 uppercase tracking-widest text-[10px]">/ month</span>
                  </div>
                </div>

                <div className="flex-grow space-y-12">
                  <ul className="space-y-4">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <Check className="text-brand-red shrink-0" size={18} />
                        <span className="text-sm text-gray-300 leading-tight">{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 opacity-30">
                        <Check className="shrink-0" size={18} />
                        <span className="text-sm text-gray-500 leading-tight line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 text-center">
                  <Link 
                    to="/contact" 
                    className={`block w-full py-5 font-black uppercase text-xs tracking-widest transition-all ${
                      plan.popular 
                      ? 'bg-brand-red text-white hover:bg-brand-red-light' 
                      : 'border border-brand-red text-brand-red hover:bg-brand-red hover:text-white'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison FAQ */}
      <section className="py-32 bg-brand-gray border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-center md:text-left">
             <HelpCircle className="text-brand-red mb-8 mx-auto md:mx-0" size={64} />
             <h3 className="text-4xl font-display font-black uppercase tracking-tighter mb-6">Need Help Choosing?</h3>
             <p className="text-gray-400 text-lg font-light leading-relaxed mb-8">Our team is ready to help you find the plan that best matches your fitness lifestyle and performance goals.</p>
             <Link to="/contact" className="font-bold text-brand-red hover:text-white uppercase tracking-widest text-sm transition-colors">
               Speak with a counselor →
             </Link>
          </div>
          <div className="flex-1 w-full space-y-4">
            {[
              { q: 'Is there a signup fee?', a: 'Only a one-time $25 physical evaluation and onboarding fee.' },
              { q: 'Can I cancel anytime?', a: 'Standard and Premium plans are month-to-month. Basic has a 6-mo commitment.' },
              { q: 'Do you offer student discounts?', a: 'Yes, 15% off any plan with a valid student ID.' },
            ].map((faq, idx) => (
              <div key={idx} className="bg-brand-black p-6 border border-white/5">
                <h5 className="font-bold text-white mb-2 uppercase tracking-tight font-display">{faq.q}</h5>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership;
