import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function BirthdayRiyaApp() {
  const [showMessage, setShowMessage] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowMessage(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 to-purple-300 p-4">
      {!showMessage ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-6xl font-bold text-pink-800"
        >
          {countdown}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-pink-800 mb-4">
            🎉 Happy Birthday Riya! 🎉
          </h1>
          <p className="text-lg text-pink-900 max-w-lg mx-auto">
            Wishing you a day filled with love, laughter, and all your favorite things.
            May this year bring you endless joy and success. You deserve the best!
          </p>
        </motion.div>
      )}
    </div>
  );
}
