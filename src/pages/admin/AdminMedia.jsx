import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminMedia = () => {
    const { toast } = useToast();

    const handleUpload = () => {
        toast({
          title: "🚧 Feature Not Implemented",
          description: "Media upload functionality is coming soon! You can request it next. 🚀",
        });
    };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Media Library</h1>
        <Button onClick={handleUpload} className="btn-primary text-white font-bold">
          <UploadCloud className="w-5 h-5 mr-2" />
          Upload New Media
        </Button>
      </div>

       <div className="bg-slate-800/70 rounded-xl p-6">
        <p className="text-center text-slate-400 py-12">
            Your media library is empty.
        </p>
      </div>
    </motion.div>
  );
};

export default AdminMedia;