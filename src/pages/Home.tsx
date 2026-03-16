import React from 'react';
import { ArrowRight, CheckCircle2, Droplets, Leaf, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-white dark:bg-stone-950 transition-colors duration-300">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-emerald-50/50 dark:bg-emerald-900/20 blur-3xl"></div>
          <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] rounded-full bg-sky-50/50 dark:bg-sky-900/20 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-32 lg:pb-40 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-sm font-semibold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                Introducing Pie Wash
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-stone-900 dark:text-white mb-6 leading-[1.1]">
                Clean Home. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-500 dark:from-emerald-400 dark:to-sky-400">
                  Green Planet.
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-stone-600 dark:text-stone-300 mb-8 leading-relaxed max-w-xl">
                Discover the power of nature with Pie Wash. Uganda's premier eco-friendly cleaning solution that's tough on stains but gentle on our environment.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30 hover:-translate-y-0.5">
                  Shop Pie Wash
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/products" className="inline-flex justify-center items-center gap-2 bg-white dark:bg-stone-900 border-2 border-stone-200 dark:border-stone-700 hover:border-emerald-200 dark:hover:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-stone-700 dark:text-stone-300 px-8 py-4 rounded-full text-lg font-medium transition-all">
                  Learn More
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-6 text-sm text-stone-500 dark:text-stone-400 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>100% Biodegradable</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>Locally Made</span>
                </div>
              </div>
            </motion.div>

            {/* Hero Image/Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:ml-auto"
            >
              <div className="relative w-full max-w-lg mx-auto aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl bg-stone-100 dark:bg-stone-800">
                {/* Placeholder for actual product image */}
                <img 
                  src="/PIEwashok.jpg" 
                  alt="Pie Wash Eco-Friendly Cleaning Product" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 dark:border-stone-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-sky-100 dark:bg-sky-900/50 rounded-full flex items-center justify-center">
                      <Droplets className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-stone-900 dark:text-white">Plant-Based</p>
                      <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">Active Ingredients</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative dots */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-[radial-gradient(#10b981_2px,transparent_2px)] dark:bg-[radial-gradient(#34d399_2px,transparent_2px)] [background-size:16px_16px] opacity-20"></div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="product" className="py-24 bg-stone-50 dark:bg-stone-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-white mb-4">Why Choose Pie Wash?</h2>
            <p className="text-lg text-stone-600 dark:text-stone-400">Formulated for the modern Ugandan home, balancing incredible cleaning power with environmental responsibility.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-stone-800 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-700 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/50 rounded-2xl flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">Eco-Friendly Formula</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Made from biodegradable, plant-based ingredients that are safe for your family and our waterways.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-stone-800 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-700 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-sky-100 dark:bg-sky-900/50 rounded-2xl flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-sky-600 dark:text-sky-400" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">Tough on Grease</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Advanced cleaning technology cuts through stubborn stains and grease with minimal effort.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-stone-800 p-8 rounded-3xl shadow-sm border border-stone-100 dark:border-stone-700 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/50 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">Gentle on Hands</h3>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                Dermatologically tested to be kind to your skin, even with frequent daily use.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact / CTA Section */}
      <section id="contact" className="py-24 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to make the switch?</h2>
          <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
            Join thousands of Ugandan households choosing a cleaner home and a greener planet with Chenova.
          </p>
          
          <form className="max-w-md mx-auto bg-white/10 backdrop-blur-md p-2 rounded-full flex flex-col sm:flex-row gap-2 border border-white/20">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-transparent border-none px-6 py-3 text-white placeholder:text-emerald-200 focus:outline-none focus:ring-0"
              required
            />
            <button 
              type="submit" 
              className="bg-white text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-emerald-50 transition-colors"
            >
              Get Updates
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
