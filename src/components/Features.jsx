import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Clock, Gift, TrendingUp, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Instant Deposits',
      description: 'Lightning-fast deposits and withdrawals with multiple payment options',
      color: '#e71322'
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Bank-level security with encrypted transactions and data protection',
      color: '#ebcf74'
    },
    {
      icon: Clock,
      title: '24/7 Live Betting',
      description: 'Round-the-clock betting on cricket, football, and more sports',
      color: '#e71322'
    },
    {
      icon: Gift,
      title: 'Exclusive Bonuses',
      description: 'Welcome bonuses, cashback offers, and loyalty rewards',
      color: '#ebcf74'
    },
    {
      icon: TrendingUp,
      title: 'Best Odds',
      description: 'Competitive odds across all sports and casino games',
      color: '#e71322'
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Dedicated customer support team available 24/7',
      color: '#ebcf74'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#e71322]/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Why Choose <span className="gradient-text">Laser247IPL</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Experience the best betting platform with unmatched features and benefits
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-8 card-hover border border-white/10"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ 
                  background: `linear-gradient(135deg, ${feature.color}40, ${feature.color}20)`,
                  boxShadow: `0 10px 30px ${feature.color}30`
                }}
              >
                <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;