import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../utils/firebase';
import { useDispatch } from 'react-redux';
import { prefillEmail } from '../store/onboardingSlice';

const TIPS = [
  "Initializing Dealbot.X...",
  "Loading your business data...",
  "Connecting to Firebase...",
  "Syncing inventory...",
  "Preparing your dashboard...",
  "Loading customer records...",
  "Almost ready...",
  "Finalizing setup..."
];

const Loading = () => {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // Initial progress animation to 85%
    const progressTimer = setTimeout(() => {
      setProgress(85);
    }, 100);

    // Tip rotation
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 1500);

    // Auth check logic
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      // Simulate min wait time for branding
      await new Promise(r => setTimeout(r, 2500)); 
      
      setProgress(100); // Complete progress

      setTimeout(async () => {
        if (user) {
          try {
            dispatch(prefillEmail(user.email));
            const profileRef = doc(db, 'users', user.uid, 'businessProfile', 'data');
            const snap = await getDoc(profileRef);
            if (snap.exists() && snap.data()?.status === 'completed') {
              navigate('/dashboard', { replace: true });
            } else {
              navigate('/onboarding', { replace: true });
            }
          } catch (e) {
            navigate('/auth/login', { replace: true });
          }
        } else {
          navigate('/landing', { replace: true });
        }
      }, 500); // wait for 100% animation to finish
    });

    // Safety timeout (5 seconds)
    const safetyTimeout = setTimeout(() => {
      navigate('/landing', { replace: true });
    }, 5000);

    return () => {
      clearTimeout(progressTimer);
      clearInterval(tipInterval);
      clearTimeout(safetyTimeout);
      unsubscribe();
    };
  }, [navigate, dispatch]);

  return (
    <div className="fixed inset-0 bg-slate-900 flex flex-col items-center justify-center overflow-hidden">
      {/* Logo Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [1, 0.8, 1], scale: 1 }}
        transition={{ 
          opacity: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 },
          scale: { duration: 0.6, ease: "easeOut" }
        }}
        className="mb-8 flex items-center gap-3"
      >
        <img src="/assets/logo.jpeg" alt="DOCLIEN Logo" className="w-12 h-12 rounded-xl object-cover shadow-[0_0_30px_rgba(124,58,237,0.5)]" />
        <h1 className="text-4xl font-extrabold tracking-tight text-white">
          DOCLI<span className="text-brand-purple">X</span>EN
        </h1>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-[300px] h-1 bg-slate-800 rounded-full overflow-hidden mb-6">
        <motion.div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: progress === 100 ? 0.3 : 2.5, ease: "easeOut" }}
        />
      </div>

      {/* Tip Messages */}
      <div className="h-6 relative w-full flex justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={tipIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
            className="text-slate-400 text-sm font-medium absolute"
          >
            {TIPS[tipIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Version Tag */}
      <div className="absolute bottom-6 right-6 opacity-20 text-slate-400 text-xs font-mono">
        v2.0
      </div>
    </div>
  );
};

export default Loading;
