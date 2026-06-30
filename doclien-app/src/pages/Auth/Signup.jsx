import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../utils/firebase';
import { useDispatch } from 'react-redux';
import { prefillEmail } from '../../store/onboardingSlice';

const provider = new GoogleAuthProvider();

const Signup = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailSuggestion, setEmailSuggestion] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Password strength logic
  const [strengthScore, setStrengthScore] = useState(0);
  const [strengthLabel, setStrengthLabel] = useState('Too weak');
  const [strengthColor, setStrengthColor] = useState('bg-red-500');

  useEffect(() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;

    setStrengthScore(score);

    if (score === 0 || score === 1) {
      setStrengthLabel('Too weak');
      setStrengthColor('bg-red-500');
    } else if (score === 2) {
      setStrengthLabel('Fair');
      setStrengthColor('bg-orange-500');
    } else if (score === 3) {
      setStrengthLabel('Good');
      setStrengthColor('bg-yellow-500');
    } else if (score === 4) {
      setStrengthLabel('Strong');
      setStrengthColor('bg-green-500');
    }
  }, [password]);

  // Email typo detection
  const handleEmailBlur = () => {
    const commonTypos = { 'gamil.com': 'gmail.com', 'gmail.con': 'gmail.com', 'yahoo.con': 'yahoo.com' };
    const domain = email.split('@')[1];
    if (domain && commonTypos[domain]) {
      setEmailSuggestion(`Did you mean ${email.split('@')[0]}@${commonTypos[domain]}?`);
    } else {
      setEmailSuggestion('');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setNameError('');

    // Validations
    if (fullName.trim().split(' ').length < 2) {
      setNameError('Please enter your full name (first and last name).');
      return;
    }
    if (strengthScore < 4) {
      setError('Password must reach Strong status.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreeTerms) {
      setError('Please accept the Terms and Conditions to continue.');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update auth profile
      await updateProfile(user, { displayName: fullName });

      // Create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        name: fullName,
        email: user.email,
        createdAt: serverTimestamp(),
        plan: 'free',
        role: 'owner',
        onboardingComplete: false
      });

      dispatch(prefillEmail(user.email));
      sessionStorage.setItem('onboardingUid', user.uid);
      navigate('/onboarding');

    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please sign in instead.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const cred = await signInWithPopup(auth, provider);
      const user = cred.user;
      
      // Check if this is a new user by trying to setDoc with merge:true 
      // If it's a new user, onboardingComplete will be false. If existing, it won't overwrite due to merge.
      await setDoc(doc(db, 'users', user.uid), {
        name: user.displayName || 'Business Owner',
        email: user.email,
        createdAt: serverTimestamp(),
        plan: 'free',
        role: 'owner',
      }, { merge: true });

      dispatch(prefillEmail(user.email));
      // For simplicity, we redirect to onboarding. The onboarding screen will check if it's already done.
      navigate('/onboarding');
    } catch (err) {
      setError('Google sign-up failed. Please try again.');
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
      className="w-full max-w-sm mx-auto"
    >
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-brand-navy mb-2">Create Account</h2>
        <p className="text-brand-charcoal opacity-70 text-sm">Join the DOCLIEN enterprise network</p>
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

      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-brand-charcoal">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="John Doe"
            required
            className={`w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all ${nameError ? 'border border-red-500' : ''}`}
          />
          {nameError && <span className="text-xs text-red-500 font-medium">{nameError}</span>}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-brand-charcoal">Business Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={handleEmailBlur}
            placeholder="admin@doclien.com"
            required
            className="w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all"
          />
          {emailSuggestion && (
            <span 
              className="text-xs text-brand-purple font-semibold cursor-pointer"
              onClick={() => { setEmail(emailSuggestion.split('mean ')[1].replace('?', '')); setEmailSuggestion(''); }}
            >
              {emailSuggestion}
            </span>
          )}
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
          {/* Strength Meter */}
          {password && (
            <div className="mt-1">
              <div className="flex h-1.5 gap-1 rounded-full overflow-hidden bg-brand-charcoal/10">
                <div className={`h-full flex-1 transition-all duration-300 ${strengthScore >= 1 ? strengthColor : 'bg-transparent'}`} />
                <div className={`h-full flex-1 transition-all duration-300 ${strengthScore >= 2 ? strengthColor : 'bg-transparent'}`} />
                <div className={`h-full flex-1 transition-all duration-300 ${strengthScore >= 3 ? strengthColor : 'bg-transparent'}`} />
                <div className={`h-full flex-1 transition-all duration-300 ${strengthScore >= 4 ? strengthColor : 'bg-transparent'}`} />
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className={`text-xs font-semibold ${strengthScore === 4 ? 'text-green-600' : 'text-brand-charcoal/60'}`}>
                  {strengthLabel}
                </span>
                <span className="text-[10px] text-brand-charcoal/40">Requires: 8+ chars, 1 num, 1 sym, 1 upper</span>
              </div>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-brand-charcoal">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            required
            className={`w-full px-4 py-3 rounded-xl text-sm bg-[#e0e5ec] shadow-neu-light outline-none focus:shadow-neu-inset focus:ring-2 focus:ring-brand-purple/30 text-brand-charcoal placeholder-brand-charcoal/40 transition-all ${confirmPassword && confirmPassword !== password ? 'border border-red-500' : ''}`}
          />
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2 mt-2">
          <input 
            type="checkbox" 
            id="terms" 
            checked={agreeTerms}
            onChange={e => setAgreeTerms(e.target.checked)}
            className="mt-1 cursor-pointer accent-brand-purple"
          />
          <label htmlFor="terms" className="text-xs text-brand-charcoal/70 leading-relaxed cursor-pointer">
            I agree to the <a href="#" className="text-brand-purple font-semibold hover:underline">Terms of Service</a> and <a href="#" className="text-brand-purple font-semibold hover:underline">Privacy Policy</a>.
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !agreeTerms || strengthScore < 4}
          title={!agreeTerms ? 'Please accept terms to continue' : strengthScore < 4 ? 'Password must be strong' : ''}
          className="w-full py-3 mt-2 rounded-xl text-sm font-bold bg-brand-navy text-white shadow-neu-dark hover:bg-brand-purple transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      {/* Divider */}
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-brand-charcoal/20" />
        <span className="text-xs font-semibold text-brand-charcoal/50 uppercase tracking-wider">or register with email</span>
        <span className="h-px flex-1 bg-brand-charcoal/20" />
      </div>

      {/* Google Sign In */}
      <button
        type="button"
        onClick={handleGoogleSignUp}
        disabled={googleLoading}
        className="w-full py-3 rounded-xl text-sm font-semibold bg-[#e0e5ec] shadow-neu-light hover:shadow-neu-inset text-brand-charcoal flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        {googleLoading ? 'Connecting...' : 'Sign Up with Google'}
      </button>

      <p className="text-center mt-6 text-sm text-brand-charcoal/60 font-medium">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-brand-purple hover:underline font-semibold">
          Sign In
        </Link>
      </p>
    </motion.div>
  );
};

export default Signup;
