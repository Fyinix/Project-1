import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Sports from '@/components/Sports';
import Casino from '@/components/Casino';
import LiveScores from '@/components/LiveScores';
import Promotions from '@/components/Promotions';
import HowToStart from '@/components/HowToStart';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-slate-900">
      <Header />
      <main>
        <Hero />
        <LiveScores />
        <Features />
        <Sports />
        <Casino />
        <Promotions />
        <HowToStart />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default HomePage;