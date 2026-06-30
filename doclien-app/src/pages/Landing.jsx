import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  CreditCard, 
  BarChart3, 
  Users, 
  Package, 
  ChevronDown, 
  ChevronUp,
  ExternalLink
} from 'lucide-react';

const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
};

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-charcoal/10 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-semibold text-brand-charcoal"
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="text-brand-purple" /> : <ChevronDown className="text-brand-charcoal/50" />}
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="mt-2 text-brand-charcoal/70 leading-relaxed text-sm">
          {answer}
        </p>
      </motion.div>
    </div>
  );
};

const Landing = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white/30 backdrop-blur-md">
      {/* Animated Blobs Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-purple/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-yellow/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Navigation Layer */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass-panel m-4 flex items-center justify-between">
          <div className="font-black text-2xl tracking-tight flex items-center gap-2 text-brand-navy">
            <img src="/assets/logo.jpeg" alt="DOCLIEN Logo" className="w-8 h-8 rounded-lg object-cover" />
            DOCLIEN
          </div>
        <div className="flex items-center gap-4">
          <Link to="/auth/login" className="text-sm font-semibold text-brand-charcoal hover:text-brand-purple transition-colors">
            Sign In
          </Link>
          <Link to="/auth/signup" className="px-5 py-2 rounded-xl text-sm font-bold bg-brand-purple text-white shadow-neu-light hover:shadow-neu-inset transition-all">
            Start Free
          </Link>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-40">
        
        {/* HERO SECTION */}
        <section className="text-center pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-brand-navy tracking-tight mb-6 leading-tight">
              The Only CRM Your Business <br className="hidden md:block"/> Will Ever Need
            </h1>
            <p className="text-lg md:text-xl text-brand-charcoal/70 max-w-2xl mx-auto mb-10 font-medium">
              Billing, Inventory, Customers, Reports – all in one place. Built for Indian SMBs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth/signup" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold bg-gradient-to-r from-brand-purple to-indigo-600 text-white shadow-neu-light hover:shadow-neu-inset hover:scale-105 transition-all">
                Start Free – No Card Needed
              </Link>
              <Link to="/auth/login" className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold border-2 border-brand-charcoal/20 text-brand-charcoal hover:bg-brand-charcoal/5 transition-all">
                Sign In
              </Link>
            </div>
          </motion.div>
        </section>

        {/* FEATURE GRID */}
        <section>
          <FadeInWhenVisible>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple mb-6">
                  <CreditCard size={28} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-3">Smart Billing</h3>
                <p className="text-brand-charcoal/70 leading-relaxed">
                  POS-style invoicing with GST, EMI, and digital receipts.
                </p>
              </div>
              <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow mb-6">
                  <Users size={28} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-3">Customer CRM</h3>
                <p className="text-brand-charcoal/70 leading-relaxed">
                  Track every customer, credit, and conversation in one place.
                </p>
              </div>
              <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-600 mb-6">
                  <Package size={28} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-3">Live Inventory</h3>
                <p className="text-brand-charcoal/70 leading-relaxed">
                  Real-time stock tracking with reorder alerts.
                </p>
              </div>
              <div className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 mb-6">
                  <BarChart3 size={28} />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-3">Business Reports</h3>
                <p className="text-brand-charcoal/70 leading-relaxed">
                  Daily, monthly, yearly insights at a glance.
                </p>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* SOCIAL PROOF & STATS */}
        <section>
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">Trusted by 500+ businesses</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-20">
              {[
                { name: "Rahul Sharma", type: "Textile Shop", quote: "Doclien completely changed how I manage my credits and inventory. The POS is lightning fast." },
                { name: "Priya Patel", type: "Medical Store", quote: "The best CRM for Indian businesses. GST billing takes 10 seconds now." },
                { name: "Amit Singh", type: "Electronics Dealer", quote: "I can track all my stores from my phone. The analytics are mind-blowing." }
              ].map((t, i) => (
                <div key={i} className="glass-card p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-charcoal/10 flex items-center justify-center font-bold text-brand-navy">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">{t.name}</h4>
                      <p className="text-xs text-brand-charcoal/60">{t.type}</p>
                    </div>
                  </div>
                  <p className="italic text-brand-charcoal/80">"{t.quote}"</p>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-20 glass-panel p-10">
              <div className="text-center">
                <div className="text-5xl font-black text-brand-purple mb-2">10,000+</div>
                <div className="text-sm font-semibold uppercase tracking-widest text-brand-charcoal/60">Invoices Generated</div>
              </div>
              <div className="hidden md:block w-px h-20 bg-brand-charcoal/10"></div>
              <div className="text-center">
                <div className="text-5xl font-black text-brand-yellow mb-2">350 Cr+</div>
                <div className="text-sm font-semibold uppercase tracking-widest text-brand-charcoal/60">Revenue Tracked</div>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* PRICING */}
        <section>
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">Simple, transparent pricing</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Free Tier */}
              <div className="glass-card p-8 flex flex-col">
                <h3 className="text-2xl font-bold text-brand-navy mb-2">Free Forever</h3>
                <div className="text-4xl font-black text-brand-purple mb-6">₹0<span className="text-lg text-brand-charcoal/50 font-medium">/mo</span></div>
                <ul className="space-y-4 mb-8 flex-1">
                  {['Basic billing', 'Up to 50 customers', '100 invoices per month', 'Email support'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-brand-charcoal/80">
                      <CheckCircle size={18} className="text-green-500" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/auth/signup" className="w-full py-3 rounded-xl text-center font-bold border-2 border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white transition-all">Get Started</Link>
              </div>

              {/* Pro Tier */}
              <div className="glass-card p-8 flex flex-col relative transform md:-translate-y-4 shadow-neu-dark border-brand-purple/30 bg-white/30">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-purple to-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
                <h3 className="text-2xl font-bold text-brand-navy mb-2">Pro</h3>
                <div className="text-4xl font-black text-brand-purple mb-6">₹999<span className="text-lg text-brand-charcoal/50 font-medium">/mo</span></div>
                <ul className="space-y-4 mb-8 flex-1">
                  {['Unlimited billing', 'Unlimited customers', 'Unlimited invoices', 'Advanced reports', 'Credit management', 'Priority support', 'Automation'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-brand-charcoal/80 font-medium">
                      <CheckCircle size={18} className="text-brand-purple" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/auth/signup" className="w-full py-3 rounded-xl text-center font-bold bg-brand-purple text-white hover:bg-indigo-600 transition-all shadow-neu-light">Upgrade to Pro</Link>
              </div>

              {/* Enterprise Tier */}
              <div className="glass-card p-8 flex flex-col">
                <h3 className="text-2xl font-bold text-brand-navy mb-2">Enterprise</h3>
                <div className="text-4xl font-black text-brand-charcoal mb-6">Custom</div>
                <ul className="space-y-4 mb-8 flex-1">
                  {['All Pro features', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-brand-charcoal/80">
                      <CheckCircle size={18} className="text-brand-charcoal" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-xl text-center font-bold border-2 border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-all">Contact Sales</button>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto">
          <FadeInWhenVisible>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="glass-card p-8">
              {[
                { q: "Can I upgrade anytime?", a: "Yes, you can upgrade or downgrade your plan at any time from the settings page." },
                { q: "Is my data safe?", a: "Yes, all data is encrypted in transit and at rest using bank-grade security." },
                { q: "Do I need a GST number?", a: "No, but having one helps with compliance and invoicing." },
                { q: "Can I add my team members?", a: "Yes, you can add unlimited team members with role-based permissions." },
                { q: "What payment methods do you accept?", a: "We accept all major credit cards, UPI, and net banking." },
                { q: "Is there a contract?", a: "No, you can cancel anytime with no questions asked." },
                { q: "Can I import my existing data?", a: "Yes, we support CSV import for customers, products, and invoices." },
                { q: "Do you offer training?", a: "Yes, we provide onboarding calls and video tutorials for all paid plans." }
              ].map((faq, i) => (
                <AccordionItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </FadeInWhenVisible>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="glass-panel rounded-b-none rounded-t-3xl mt-20 pt-16 pb-8 px-6 border-b-0 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="font-black text-xl tracking-tight flex items-center gap-2 text-brand-navy mb-4">
              <img src="/assets/logo.jpeg" alt="DOCLIEN Logo" className="w-6 h-6 rounded object-cover" />
              DOCLIEN
            </div>
            <p className="text-sm text-brand-charcoal/60 max-w-xs">The only CRM your business will ever need. Built for Indian SMBs.</p>
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-brand-charcoal/70">
              <li><Link to="#" className="hover:text-brand-purple">Features</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">Pricing</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">FAQ</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-brand-charcoal/70">
              <li><Link to="#" className="hover:text-brand-purple">About Us</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">Contact</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-brand-navy mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-brand-charcoal/70">
              <li><Link to="#" className="hover:text-brand-purple">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-brand-purple">GDPR</Link></li>
            </ul>
            <div className="flex gap-4 mt-6 text-brand-charcoal/50">
              <a href="#" className="hover:text-brand-purple transition-colors"><ExternalLink className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-purple transition-colors"><ExternalLink className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-purple transition-colors"><ExternalLink className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-brand-charcoal/10 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-charcoal/50">
          <p>© {new Date().getFullYear()} DOCLIEN. All rights reserved.</p>
          <p className="flex items-center gap-1">Made with <span className="text-red-500">♥</span> in India</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
