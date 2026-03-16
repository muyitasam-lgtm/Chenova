import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, Moon, Sun } from 'lucide-react';
import { FaInstagram, FaLinkedin, FaTiktok, FaWhatsapp } from 'react-icons/fa6';
import { motion } from 'motion/react';
import Home from './pages/Home';
import Products from './pages/Products';
import MissionVision from './pages/MissionVision';
import Impact from './pages/Impact';
import FAQ from './pages/FAQ';
import AIAssistant from './components/AIAssistant';
import CookieBanner from './components/CookieBanner';
import { useTheme } from './components/ThemeProvider';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  // Helper to close menu on navigation
  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 font-sans text-stone-900 dark:text-stone-50 selection:bg-emerald-200 selection:text-emerald-900 dark:selection:bg-emerald-900 dark:selection:text-emerald-100 transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={handleNavClick}>
              <img 
                src="/Chenova%20logo%201.jpg" 
                alt="Chenova Logo" 
                className="w-10 h-10 object-contain rounded-xl" 
              />
              <span className="font-bold text-xl tracking-tight text-emerald-950 dark:text-emerald-50">Chenova</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Home</Link>
              <Link to="/#about" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">About Us</Link>
              <Link to="/products" className={`text-sm font-medium transition-colors ${location.pathname === '/products' ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Products</Link>
              <Link to="/mission-vision" className={`text-sm font-medium transition-colors ${location.pathname === '/mission-vision' ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Mission & Vision</Link>
              <Link to="/impact" className={`text-sm font-medium transition-colors ${location.pathname === '/impact' ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Impact</Link>
              <Link to="/#contact" className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Contact</Link>
              
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 text-stone-500 hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400 transition-colors rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <Link to="/products" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md">
                Buy Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 text-stone-500 hover:text-emerald-600 dark:text-stone-400 dark:hover:text-emerald-400 transition-colors rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-stone-500 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 focus:outline-none p-2"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 px-4 pt-2 pb-6 space-y-1 shadow-lg"
          >
            <Link to="/" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">Home</Link>
            <Link to="/#about" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">About Us</Link>
            <Link to="/products" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">Products</Link>
            <Link to="/mission-vision" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">Mission & Vision</Link>
            <Link to="/impact" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">Impact</Link>
            <Link to="/#contact" onClick={handleNavClick} className="block px-3 py-3 text-base font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg">Contact</Link>
            <div className="pt-4 px-3">
              <Link to="/products" onClick={handleNavClick} className="w-full block text-center bg-emerald-600 text-white px-5 py-3 rounded-xl text-base font-medium shadow-sm">
                Buy Now
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/mission-vision" element={<MissionVision />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>

      {/* AI Assistant */}
      <AIAssistant />

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img 
                  src="/Chenova%20logo%201.jpg" 
                  alt="Chenova Logo" 
                  className="w-8 h-8 object-contain rounded-lg" 
                />
                <span className="font-bold text-xl text-white">Chenova</span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed mb-6">
                Chenova Company Limited is dedicated to manufacturing high-quality, eco-friendly cleaning solutions for the modern Ugandan home.
              </p>
              <div className="flex items-center gap-4">
                <a href="https://wa.me/256703627828" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all" aria-label="WhatsApp">
                  <FaWhatsapp className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/chenova_ltd?igsh=MTdhMGF3cGtwdjU3bw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all" aria-label="Instagram">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all" aria-label="TikTok">
                  <FaTiktok className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/chenova-company-ltd/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all" aria-label="LinkedIn">
                  <FaLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
                <li><Link to="/#about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
                <li><Link to="/products" className="hover:text-emerald-400 transition-colors">Products</Link></li>
                <li><Link to="/mission-vision" className="hover:text-emerald-400 transition-colors">Mission & Vision</Link></li>
                <li><Link to="/impact" className="hover:text-emerald-400 transition-colors">Impact</Link></li>
                <li><Link to="/faq" className="hover:text-emerald-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>Kampala, Uganda</li>
                <li><a href="mailto:hellochenova.africa@gmail.com" className="hover:text-emerald-400 transition-colors">hellochenova.africa@gmail.com</a></li>
                <li>+256 393242644</li>
                <li>+256 703 627 828 (WhatsApp)</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-800 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Chenova Company Limited. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie Banner */}
      <CookieBanner />
    </div>
  );
}

export default App;

