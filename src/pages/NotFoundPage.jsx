import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-red-950 to-slate-900 text-white p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="text-9xl font-black gradient-text">404</h1>
        <h2 className="text-4xl font-bold text-white mt-4">Page Not Found</h2>
        <p className="text-lg text-white/80 mt-2 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="btn-primary text-white font-bold px-8 py-6 text-lg rounded-xl">
            <Home className="w-5 h-5 mr-2" />
            Go Back Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;