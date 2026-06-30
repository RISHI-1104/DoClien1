import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CreditCard, Users, Package, BarChart3 } from 'lucide-react';

const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
};

const TypewriterHeadline = () => {
  const words = [
    "For Textile Shops",
    "For Medical Stores",
    "For Electronics Dealers",
    "For Wholesale Distributors",
    "For Service Businesses"
  ];
  
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typewriter effect
  useEffect(() => {
    if (index >= words.length) {
      setIndex(0);
      return;
    }

    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => prev + 1);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : subIndex === words[index].length ? 1000 : 100, parseInt(Math.random() * 200)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 h-[80px] md:h-[120px]">
      {`${words[index].substring(0, subIndex)}${blink ? "|" : " "}`}
    </h1>
  );
};

const Intro = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-navy">
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60]">
        <div 
          className="h-full bg-brand-yellow transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Global Background Video covers this now */}
      <div className="fixed inset-0 z-0 bg-brand-navy/60 backdrop-blur-[2px]" />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${scrollProgress > 0.05 ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className={`font-black text-2xl tracking-tight flex items-center gap-2 ${scrollProgress > 0.05 ? 'text-brand-navy' : 'text-white'}`}>
            <img src="/assets/logo.jpeg" alt="DOCLIEN Logo" className="w-8 h-8 rounded-lg object-cover" />
            DOCLIEN
          </div>
          <Link to="/auth/login" className={`text-sm font-bold transition-colors ${scrollProgress > 0.05 ? 'text-brand-charcoal hover:text-brand-purple' : 'text-white/80 hover:text-white'}`}>
            Sign In
          </Link>
        </div>
      </nav>

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-brand-charcoal/10 z-50">
        <Link to="/auth/signup" className="block w-full py-3 rounded-xl text-center font-bold bg-brand-purple text-white shadow-neu-light">
          Start Free
        </Link>
      </div>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="min-h-screen flex items-center justify-center text-center px-6 pt-20">
          <div className="max-w-4xl mx-auto w-full">
            <TypewriterHeadline />
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-white/80 font-medium mb-12"
            >
              The only CRM your business will ever need. Built for Indian SMBs.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none"
            >
              <Link to="/auth/signup" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold bg-brand-yellow text-brand-navy shadow-[0_0_20px_rgba(255,183,77,0.4)] hover:shadow-[0_0_30px_rgba(255,183,77,0.6)] hover:scale-105 transition-all">
                Start Free Account
              </Link>
              <Link to="/auth/login" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold border-2 border-white/30 text-white hover:bg-white/10 transition-all">
                Sign In
              </Link>
            </motion.div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section className="py-32 px-6 bg-white/5 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto">
            <FadeInWhenVisible>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Everything you need to grow</h2>
              </div>
            </FadeInWhenVisible>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: CreditCard, title: "Smart Billing", desc: "POS-style invoicing with GST, EMI, and digital receipts.", color: "text-brand-yellow", bg: "bg-brand-yellow/10" },
                { icon: Users, title: "Customer CRM", desc: "Track every customer, credit, and conversation in one place.", color: "text-brand-purple", bg: "bg-brand-purple/20" },
                { icon: Package, title: "Live Inventory", desc: "Real-time stock tracking with reorder alerts.", color: "text-green-400", bg: "bg-green-400/10" },
                { icon: BarChart3, title: "Business Reports", desc: "Daily, monthly, yearly insights at a glance.", color: "text-blue-400", bg: "bg-blue-400/10" }
              ].map((f, i) => (
                <FadeInWhenVisible key={i} delay={i * 0.1}>
                  <div className="bg-white/10 border border-white/10 p-8 rounded-3xl hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
                    <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center ${f.color} mb-6`}>
                      <f.icon size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">{f.title}</h3>
                    <p className="text-white/70 leading-relaxed text-lg">{f.desc}</p>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-32 px-6 bg-brand-navy">
          <FadeInWhenVisible>
            <div className="max-w-4xl mx-auto text-center border border-white/10 bg-white/5 p-12 md:p-20 rounded-[3rem] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 to-brand-yellow/20 blur-3xl mix-blend-overlay" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to grow your business?</h2>
                <Link to="/auth/signup" className="inline-block px-10 py-5 rounded-2xl text-lg font-bold bg-white text-brand-navy shadow-xl hover:scale-105 transition-all">
                  Create Free Account
                </Link>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-brand-navy pt-12 pb-24 md:pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-black text-xl tracking-tight flex items-center gap-2 text-white mb-4">
              <img src="/assets/logo.jpeg" alt="DOCLIEN Logo" className="w-6 h-6 rounded object-cover" />
              DOCLIEN
            </div>
          </div>
          <p className="text-white/50 text-sm">The only CRM your business will ever need.</p>
          <div className="flex gap-6 text-sm text-white/60">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms</Link>
            <Link to="#" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Intro;
