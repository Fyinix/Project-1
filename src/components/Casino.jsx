import React from 'react';
import { motion } from 'framer-motion';
import { Spade, Diamond, Heart, Club } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Casino = () => {
  const games = [
    {
      title: 'Blackjack',
      description: 'Classic card game with multiple variants and live dealers',
      image: 'Elegant blackjack table with cards and chips in luxury casino',
      icon: Spade,
      color: '#e71322'
    },
    {
      title: 'Roulette',
      description: 'European and American roulette with live streaming',
      image: 'Spinning roulette wheel with golden details in premium casino',
      icon: Diamond,
      color: '#ebcf74'
    },
    {
      title: 'Teen Patti',
      description: 'Traditional Indian card game with exciting variations',
      image: 'Teen Patti cards game setup with traditional Indian casino ambiance',
      icon: Heart,
      color: '#e71322'
    },
    {
      title: 'Poker',
      description: 'Texas Hold\'em, Omaha and more poker variants',
      image: 'Professional poker table with cards and chips in modern casino',
      icon: Club,
      color: '#ebcf74'
    }
  ];

  return (
    <section id="casino" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ebcf74]/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Premium <span className="gradient-text">Casino Games</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Experience the thrill of world-class casino games with live dealers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl card-hover"
            >
              <div className="glass-effect border-2 border-white/10 h-full">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    alt={game.title}
                   src="https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ 
                        background: `linear-gradient(135deg, ${game.color}60, ${game.color}30)`,
                        boxShadow: `0 8px 20px ${game.color}40`
                      }}
                    >
                      <game.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">{game.title}</h3>
                  <p className="text-white/60 text-sm mb-4">{game.description}</p>
                  
                  <Button
                    onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
                    className="w-full btn-secondary text-slate-900 font-semibold"
                  >
                    Play Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
            className="btn-primary text-white font-bold px-12 py-6 text-lg rounded-xl"
          >
            Explore All Casino Games
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Casino;