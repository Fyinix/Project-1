import React from 'react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { motion } from 'framer-motion';
import { FileText, Image, Tags, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const StatCard = ({ icon, label, value, color, onClick }) => {
  const Icon = icon;
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className={`bg-slate-800/70 p-6 rounded-xl border-l-4 ${color} cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`p-3 rounded-full bg-slate-700`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

const AdminDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const unimplementedFeatureToast = () => {
    toast({
      title: "🚧 Feature Not Implemented",
      description: "This feature isn't implemented yet—but you can request it in your next prompt! 🚀",
      variant: "destructive"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.email}!</h1>
      <p className="text-slate-400 mb-8">Here's a quick overview of your site.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={FileText} label="Total Posts" value="0" color="border-red-500" onClick={unimplementedFeatureToast} />
        <StatCard icon={Tags} label="Categories" value="0" color="border-yellow-500" onClick={unimplementedFeatureToast} />
        <StatCard icon={Image} label="Media Files" value="0" color="border-green-500" onClick={unimplementedFeatureToast} />
        <StatCard icon={Users} label="Users" value="1" color="border-blue-500" onClick={unimplementedFeatureToast} />
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {/* Quick Actions will be implemented later */}
        </div>
      </div>
    </motion.div>
  );
};

export default AdminDashboard;