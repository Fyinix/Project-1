import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Percent, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Promotions = () => {
  const promotions = [
    {
      icon: Gift,
      title: 'Welcome Bonus',
      offer: '100% up to ₹25,000',
      description: 'Get a massive welcome bonus on your first deposit',
      color: '#e71322'
    },
    {
      icon: Percent,
      title: 'Cashback Offer',
      offer: '10% Weekly Cashback',
      description: 'Get 10% cashback on your weekly losses',
      color: '#ebcf74'
    },
    {
      icon: Star,
      title: 'Loyalty Rewards',
      offer: 'VIP Program',
      description: 'Exclusive rewards and bonuses for loyal players',
      color: '#e71322'
    },
    {
      icon: Zap,
      title: 'Refer & Earn',
      offer: '₹5,000 per Referral',
      description: 'Earn rewards for every friend you refer',
      color: '#ebcf74'
    }
  ];

  return (
    <section id="promotions" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#e71322]/10 via-transparent to-[#ebcf74]/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Exclusive <span className="gradient-text">Promotions</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Boost your winnings with our incredible bonuses and offers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {promotions.map((promo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-2xl p-6 border-2 border-white/10 relative overflow-hidden"
            >
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30"
                style={{ background: promo.color }}
              />
              
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 relative z-10"
                style={{ 
                  background: `linear-gradient(135deg, ${promo.color}40, ${promo.color}20)`,
                  boxShadow: `0 10px 30px ${promo.color}30`
                }}
              >
                <promo.icon className="w-8 h-8" style={{ color: promo.color }} />
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-white relative z-10">{promo.title}</h3>
              <p className="text-2xl font-black mb-3 relative z-10" style={{ color: promo.color }}>
                {promo.offer}
              </p>
              <p className="text-white/60 text-sm relative z-10">{promo.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-effect rounded-3xl p-12 text-center border-2 border-[#e71322]/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#e71322]/20 to-[#ebcf74]/20" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
              Ready to Start Winning?
            </h3>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of winners and claim your exclusive bonuses today!
            </p>
            
            <Button
              onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
              className="btn-primary text-white font-bold px-12 py-6 text-lg rounded-xl"
            >
              <Gift className="w-5 h-5 mr-2" />
              Claim Your Bonus Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Promotions;