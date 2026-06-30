import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../utils/firebase';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleReset = async (e) => {
    e.preventDefault();
    if (cooldown > 0) return;
    
    setError('');
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setSent(true);
      setCooldown(60);
    } catch (err) {
      if (err.code === 'auth/user-not-found') {
        setError('No account found with this email address.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError('Unable to send reset email. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-sm mx-auto"
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-brand-navy mb-2">Forgot Password</h2>
        <p className="text-brand-charcoal opacity-70 text-sm">Enter your email address and we'll send you a link to reset your password.</p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium flex items-start gap-2"
        >
          <span>⚠</span> {error}
        </motion.div>
      )}

      {sent ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border border-green-200 p-4 rounded-xl text-sm text-green-700 shadow-neu-light mb-6 flex items-start gap-3"
        >
          <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
            ✓
          </div>
          <div>
            <p className="font-bold mb-1">Reset link sent!</p>
            <p className="text-green-600/80">Check your email inbox. If you don't see it, check your spam folder.</p>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleReset} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-brand-charcoal">Registered Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@doclien.com"
              required
              className="w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading || cooldown > 0}
            className="w-full py-3 mt-2 rounded-xl text-sm font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending...' : cooldown > 0 ? `Try again in ${cooldown}s` : 'Send Reset Link'}
          </button>
        </form>
      )}

      {sent && cooldown === 0 && (
        <button 
          onClick={handleReset}
          className="w-full py-3 rounded-xl text-sm font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all duration-300 mb-6"
        >
          Send Again
        </button>
      )}

      <div className="text-center mt-6 text-sm text-brand-charcoal font-medium">
        <Link to="/auth/login" className="text-brand-purple hover:underline ml-1 font-semibold">Back to Sign In</Link>
      </div>
    </motion.div>
  );
};

export default ForgotPassword;
