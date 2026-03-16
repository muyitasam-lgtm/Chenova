import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Leaf, Shield, Users } from 'lucide-react';

export default function MissionVision() {
  return (
    <main className="pt-20 bg-stone-50 dark:bg-stone-950 transition-colors duration-300 min-h-screen">
      {/* Header */}
      <section className="bg-emerald-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-6"
          >
            Our Mission & Vision
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-emerald-100 max-w-2xl mx-auto"
          >
            Driving the transition to sustainable, safe, and effective cleaning solutions in Uganda.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-stone-900 p-10 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-800"
            >
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
                To manufacture and provide high-quality, eco-friendly cleaning solutions that are tough on dirt but gentle on the environment and safe for every Ugandan home. We strive to innovate continuously, ensuring our products protect both our customers and the planet.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-stone-900 p-10 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-800"
            >
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">Our Vision</h2>
              <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
                To be the leading provider of sustainable home care products in Uganda and across East Africa, recognized for our unwavering commitment to environmental stewardship, community health, and uncompromising product excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-stone-100 dark:bg-stone-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-4">Our Core Values</h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              The principles that guide everything we do at Chenova.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Leaf className="w-6 h-6" />, title: 'Sustainability', desc: 'Prioritizing the planet in every product we create and process we use.' },
              { icon: <Shield className="w-6 h-6" />, title: 'Quality', desc: 'Never compromising on the effectiveness and safety of our cleaning solutions.' },
              { icon: <Heart className="w-6 h-6" />, title: 'Integrity', desc: 'Being transparent about our ingredients and honest with our customers.' },
              { icon: <Users className="w-6 h-6" />, title: 'Community', desc: 'Supporting and uplifting the local Ugandan communities we serve.' }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-stone-800 p-8 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-700 text-center transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mx-auto mb-6 text-emerald-600 dark:text-emerald-400">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
