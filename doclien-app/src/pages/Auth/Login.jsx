import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../utils/firebase';
import { useDispatch } from 'react-redux';
import { prefillEmail } from '../../store/onboardingSlice';

const provider = new GoogleAuthProvider();

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // After login, check if onboarding is done
  const handlePostLogin = async (user) => {
    dispatch(prefillEmail(user.email));
    try {
      const profileRef = doc(db, 'users', user.uid, 'businessProfile', 'data');
      const snap = await getDoc(profileRef);
      if (snap.exists() && snap.data()?.status === 'completed') {
        navigate('/app/dashboard');
      } else {
        navigate('/onboarding');
      }
    } catch (err) {
      // Firestore check failed (e.g. new Google user) — send to onboarding
      console.warn('Profile check failed, redirecting to onboarding:', err);
      navigate('/onboarding');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      await handlePostLogin(cred.user);
    } catch (err) {
      if (err.code === 'auth/user-not-found') {
        setError('No account found with this email. Please create one.');
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again.');
      } else if (err.code === 'auth/invalid-credential') {
        setError('Invalid credentials. Check your email and password.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const cred = await signInWithPopup(auth, provider);
      await handlePostLogin(cred.user);
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-sm"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-brand-navy mb-2">Sign In</h2>
        <p className="text-brand-charcoal opacity-70 text-sm">Access your DOCLIEN workspace</p>
      </div>

      {/* Error Banner */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium flex items-start gap-2"
        >
          <span>⚠</span> {error}
          {error.includes('create one') && (
            <Link to="/auth/signup" className="ml-1 underline font-bold text-brand-purple">Create Account →</Link>
          )}
        </motion.div>
      )}

      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-brand-charcoal">Work Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="admin@doclien.com"
            required
            className="w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-brand-charcoal">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all"
          />
        </div>

        <div className="flex justify-end">
          <Link to="/auth/forgot-password" className="text-xs font-semibold text-brand-purple hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl text-sm font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all duration-300 disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-brand-charcoal/20" />
        <span className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider">or</span>
        <span className="h-px flex-1 bg-brand-charcoal/20" />
      </div>

      {/* Google Sign In */}
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={googleLoading}
        className="w-full py-3 rounded-xl text-sm font-semibold bg-[#e0e5ec] shadow-neu-light hover:shadow-neu-inset text-brand-charcoal flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        {googleLoading ? 'Connecting...' : 'Continue with Google'}
      </button>

      <p className="text-center mt-6 text-sm text-brand-charcoal/60 font-medium">
        Don't have an account?{' '}
        <Link to="/auth/signup" className="text-brand-purple hover:underline font-semibold">
          Create one →
        </Link>
      </p>
    </motion.div>
  );
};

export default Login;
