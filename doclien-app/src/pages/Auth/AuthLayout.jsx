import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import MobileBlocker from '../../components/layout/MobileBlocker';

const AuthLayout = () => {
  return (
    <MobileBlocker>
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-white/30 backdrop-blur-md">
        
        {/* Animated Background Elements */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full blur-[100px] opacity-30 bg-brand-purple"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] left-[-10%] w-[900px] h-[900px] rounded-full blur-[120px] opacity-20 bg-brand-navy"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] left-[20%] w-[400px] h-[400px] rounded-full blur-[80px] opacity-30 bg-brand-yellow"
        />

        {/* Liquid Glass Container */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-5xl grid grid-cols-2 rounded-3xl overflow-hidden glass-lg shadow-neu-dark mx-4"
        >
          {/* Left Side - Brand Story */}
          <div className="p-12 flex flex-col justify-between bg-white/5 backdrop-blur-3xl border-r border-white/10">
            <div>
              <motion.img 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                src="/assets/logo.jpeg" 
                alt="DOCLIEN" 
                className="w-16 h-16 rounded-2xl shadow-neu-light object-cover mb-8"
              />
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-4xl font-bold text-white mb-4 leading-tight"
              >
                Welcome back to <br/><span className="text-brand-yellow">DOCLIEN</span>
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-white/80 text-lg max-w-sm"
              >
                Enterprise-grade CRM and POS tailored for ambitious businesses.
              </motion.p>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-xs font-semibold tracking-widest text-brand-yellow uppercase"
            >
              Serve The Throne ~ Build Your Own
            </motion.div>
          </div>

          {/* Right Side - Dynamic Form Area */}
          <div className="bg-[#ECEFF1] p-12 flex items-center justify-center relative">
            <Outlet />
          </div>

        </motion.div>
      </div>
    </MobileBlocker>
  );
};

export default AuthLayout;

