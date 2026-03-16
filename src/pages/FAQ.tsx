import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "What is Pie Wash?",
    answer: "Pie Wash is Chenova's flagship eco-friendly cleaning solution. It is a highly efficient, plant-based detergent formulated with natural citrus extracts and citric acid. Priced at UGX 15,000, it offers a sustainable alternative to chemical-heavy imported detergents."
  },
  {
    question: "How does Pie Wash help protect Lake Victoria?",
    answer: "Traditional detergents often contain harmful phosphates that cause toxic algal blooms in water bodies like Lake Victoria. Pie Wash is 100% phosphate-free and biodegradable, meaning it breaks down safely without harming aquatic life or contributing to water toxicity."
  },
  {
    question: "Are your products safe for sensitive skin?",
    answer: "Yes! Because we use natural, plant-based ingredients rather than harsh synthetic chemicals, our products are very gentle. In fact, we have zero reported cases of skin irritation or respiratory issues from our customers."
  },
  {
    question: "Where are Chenova products manufactured?",
    answer: "All our products are proudly manufactured locally in Uganda. By producing locally, we reduce our carbon footprint from transportation and create jobs within our community while addressing local environmental challenges."
  },
  {
    question: "What is Chenova's long-term sustainability mission?",
    answer: "Our mission is to drastically reduce chemical runoff, plastic waste, and water toxicity in Uganda. We are actively transitioning towards 100% post-consumer recycled packaging and are in the process of implementing refill stations to completely eliminate single-use plastics from our supply chain."
  },
  {
    question: "Do you offer bulk purchasing or refill options?",
    answer: "We are currently rolling out refill stations in select locations to help our customers eliminate single-use plastics. For bulk purchasing inquiries, please reach out to us directly via our contact page or WhatsApp."
  },
  {
    question: "Is Pie Wash as effective as regular chemical detergents?",
    answer: "Absolutely. Our concentrated formula is actually up to 3x more efficient than standard detergents. The natural citrus extracts and citric acid are incredibly tough on stains and grease while remaining gentle on fabrics and surfaces."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className="border-b border-stone-200 dark:border-stone-800 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-medium text-stone-900 dark:text-stone-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors pr-8">
          {question}
        </span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-stone-100 dark:bg-stone-800 text-stone-500 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'}`}>
          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-stone-600 dark:text-stone-400 leading-relaxed pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-20 min-h-screen bg-stone-50 dark:bg-stone-950">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550461716-bf91732120b4?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-800/50 rounded-2xl border border-emerald-700/50 mb-6 backdrop-blur-sm">
            <HelpCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about Pie Wash, our eco-friendly mission, and how we're making a difference in Uganda.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-xl border border-stone-200 dark:border-stone-800 p-6 md:p-10">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          {/* Still have questions? */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">Still have questions?</h3>
            <p className="text-stone-600 dark:text-stone-400 mb-8">
              Can't find the answer you're looking for? Please chat to our friendly team.
            </p>
            <Link 
              to="/#contact" 
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all hover:-translate-y-1 shadow-lg shadow-emerald-600/20"
            >
              <MessageCircle className="w-5 h-5" />
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
