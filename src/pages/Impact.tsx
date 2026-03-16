import React from 'react';
import { BarChart3, TrendingUp, Droplets, Recycle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const DataRow = ({ label, value, percentage }: { label: string, value: string, percentage: string }) => (
  <div className="bg-stone-800/40 hover:bg-stone-800/80 transition-colors duration-300 rounded-xl p-5 border border-stone-700/50 group">
    <div className="flex justify-between items-end mb-3">
      <span className="text-stone-300 font-medium group-hover:text-white transition-colors">{label}</span>
      <span className="text-2xl font-bold text-white font-mono tracking-tight">{value}</span>
    </div>
    <div className="w-full bg-stone-700/50 rounded-full h-2 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: percentage }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
        className="bg-emerald-500 h-full rounded-full relative"
      >
        <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse"></div>
      </motion.div>
    </div>
  </div>
);

export default function Impact() {
  return (
    <div className="pt-20 min-h-screen bg-stone-50 dark:bg-stone-950">
      {/* Data / Impact Section */}
      <section id="impact" className="py-24 md:py-32 bg-stone-900 dark:bg-stone-950 text-white overflow-hidden relative">
        {/* Abstract background */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[128px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] bg-emerald-700 rounded-full blur-[128px] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <BarChart3 className="h-8 w-8 text-emerald-400" />
                </div>
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">Data-Driven Impact</h2>
              </div>
              <p className="text-stone-400 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
                We believe in tracking our footprint. By transitioning to Pie Wash, communities can significantly reduce chemical runoff. Here is the projected impact of 1,000 households switching to Chenova solutions in a single year.
              </p>
              
              <div className="space-y-6">
                <DataRow label="Harmful Phosphates Prevented" value="2.4 Tons" percentage="100%" />
                <DataRow label="Plastic Waste Reduced" value="1,500 kg" percentage="85%" />
                <DataRow label="Water Toxicity Reduction" value="High" percentage="92%" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden relative border border-stone-800 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80" 
                  alt="Clean water impact" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="grid grid-cols-2 gap-4 md:gap-6">
                    <div className="bg-stone-900/60 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-2xl hover:-translate-y-1 transition-transform duration-300">
                      <TrendingUp className="w-6 h-6 text-emerald-400 mb-3" />
                      <div className="text-3xl font-bold text-white font-mono mb-1">3x</div>
                      <div className="text-xs text-stone-300 uppercase tracking-widest font-semibold">More Efficient</div>
                    </div>
                    <div className="bg-stone-900/60 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-2xl hover:-translate-y-1 transition-transform duration-300">
                      <ShieldCheck className="w-6 h-6 text-emerald-400 mb-3" />
                      <div className="text-3xl font-bold text-white font-mono mb-1">100%</div>
                      <div className="text-xs text-stone-300 uppercase tracking-widest font-semibold">Safe for Lakes</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Content Section */}
      <section className="py-24 md:py-32 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-extrabold tracking-tight text-stone-900 dark:text-white mb-6">Measuring What Matters</h2>
            <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed">
              Our commitment to sustainability isn't just a promise—it's a measurable reality. We track our environmental impact across every stage of production and usage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-stone-50/50 dark:bg-stone-800/50 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Droplets className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Water Conservation</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Our concentrated formulas require significantly less water during manufacturing and use, saving thousands of liters annually.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-stone-50/50 dark:bg-stone-800/50 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <Recycle className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Circular Economy</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                We're moving towards 100% post-consumer recycled packaging and implementing refill stations to eliminate single-use plastics.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-stone-50/50 dark:bg-stone-800/50 p-8 rounded-3xl border border-stone-200 dark:border-stone-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Health Metrics</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Zero reported cases of skin irritation or respiratory issues from our products, tracked through continuous customer feedback loops.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
