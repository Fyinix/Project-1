import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scoreFrameRef = useRef(null);

  useEffect(() => {
    const scoreFrame = scoreFrameRef.current;
    if (scoreFrame && !scoreFrame.querySelector('iframe')) {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `var html = document.getElementById('score-frame');html.innerHTML = '<iframe src="https://cwidget.crictimes.org/?v=1.1&a=ff0000" style="width:100%;min-height: 460px;" frameborder="0" scrolling="yes"></iframe>';`;
      scoreFrame.appendChild(script);
    }
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#e71322]/20 via-transparent to-[#ebcf74]/20 pointer-events-none" />
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#e71322]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#ebcf74]/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-[#e71322]/20 px-4 py-2 rounded-full border border-[#e71322]/30"
            >
              <Sparkles className="w-4 h-4 text-[#ebcf74]" />
              <span className="text-sm font-medium text-[#ebcf74]">India's Premier Betting Platform</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              <span className="gradient-text">Win Big</span>
              <br />
              <span className="text-white">With Laser247</span>
            </h1>

            <p className="text-xl text-white/80 leading-relaxed">
              Experience the ultimate thrill of sports betting and casino games. Live cricket action, football excitement, and premium casino entertainment—all in one place!
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
                className="btn-primary text-white font-bold px-8 py-6 text-lg rounded-xl"
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Betting Now
              </Button>
              <Button
                onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
                className="glass-effect text-white font-semibold px-8 py-6 text-lg rounded-xl hover:bg-white/10"
              >
                Get Bonus
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <TrendingUp className="w-8 h-8 text-[#ebcf74] mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">24/7</p>
                <p className="text-sm text-white/60">Live Betting</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <Shield className="w-8 h-8 text-[#ebcf74] mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-sm text-white/60">Secure</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <Sparkles className="w-8 h-8 text-[#ebcf74] mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">50K+</p>
                <p className="text-sm text-white/60">Active Users</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-effect rounded-3xl p-8 shadow-2xl border-2 border-[#e71322]/30">
              <div id="score-frame" ref={scoreFrameRef} className="w-full">
                <a rel="nofollow" href="https://www.crictimes.org/cricket-scores" className="text-[#ebcf74] hover:underline">Live Cricket Scores</a>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#ebcf74]/30 rounded-full blur-2xl pulse-glow" />
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#e71322]/30 rounded-full blur-2xl pulse-glow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;