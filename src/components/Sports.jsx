import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sports = () => {
  const sports = [
    {
      title: 'Cricket Betting',
      description: 'IPL, T20, ODI, Test matches with live in-play betting',
      image: 'Professional cricket stadium with players in action during IPL match',
      icon: Trophy
    },
    {
      title: 'Football Betting',
      description: 'Premier League, La Liga, Champions League and more',
      image: 'Exciting football match in a packed stadium with players celebrating',
      icon: Target
    },
    {
      title: 'Live Sports',
      description: 'Real-time betting on tennis, basketball, kabaddi and more',
      image: 'Multiple sports action shots including tennis and basketball',
      icon: Flame
    }
  ];

  return (
    <section id="sports" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#e71322]/10 via-transparent to-[#ebcf74]/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">Sports Betting</span> Excellence
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Bet on your favorite sports with the best odds and live updates
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {sports.map((sport, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-3xl card-hover"
            >
              <div className="glass-effect p-8 h-full border-2 border-[#e71322]/30">
                <div className="relative h-64 mb-6 rounded-2xl overflow-hidden">
                  <img 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    alt={sport.title}
                   src="https://images.unsplash.com/photo-1555617289-f8a4e290891a" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <sport.icon className="w-12 h-12 text-[#ebcf74]" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">{sport.title}</h3>
                <p className="text-white/70 mb-6">{sport.description}</p>
                
                <Button
                  onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
                  className="btn-primary w-full text-white font-semibold"
                >
                  Start Betting
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sports;