import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, CreditCard, Trophy, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HowToStart = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Sign Up',
      description: 'Create your account in just 2 minutes with simple registration',
      step: '01'
    },
    {
      icon: CreditCard,
      title: 'Make Deposit',
      description: 'Add funds securely using multiple payment methods',
      step: '02'
    },
    {
      icon: Trophy,
      title: 'Place Bets',
      description: 'Choose your favorite sports or casino games and start betting',
      step: '03'
    },
    {
      icon: Rocket,
      title: 'Win & Withdraw',
      description: 'Enjoy your winnings with instant withdrawal options',
      step: '04'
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
            How to <span className="gradient-text">Get Started</span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Start your winning journey in just 4 simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              <div className="glass-effect rounded-2xl p-8 h-full border-2 border-white/10 relative overflow-hidden group hover:border-[#e71322]/50 transition-all duration-300">
                <div className="absolute top-4 right-4 text-6xl font-black text-white/5 group-hover:text-[#e71322]/10 transition-colors">
                  {step.step}
                </div>
                
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e71322]/40 to-[#ebcf74]/40 flex items-center justify-center mb-6 relative z-10">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white relative z-10">{step.title}</h3>
                <p className="text-white/70 relative z-10">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#e71322] to-[#ebcf74] transform -translate-y-1/2 z-20" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            onClick={() => window.open('https://wa.link/lesar247shivaji', '_blank')}
            className="btn-primary text-white font-bold px-12 py-6 text-lg rounded-xl"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Get Started Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowToStart;