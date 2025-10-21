import React from 'react';
import { motion } from 'framer-motion';

const LiveScores = () => {
  return (
    <section className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#e71322]/10 to-[#ebcf74]/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-effect rounded-2xl p-6 shadow-xl border border-white/10"
        >
          <h2 className="text-2xl font-bold text-center mb-6 gradient-text">Live Match Updates</h2>
          <div className="w-full">
            <iframe 
              src="https://bwidget.crictimes.org/" 
              style={{ width: '100%', minHeight: '250px' }} 
              frameBorder="0" 
              scrolling="yes"
              title="Live Cricket Scores Widget"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveScores;