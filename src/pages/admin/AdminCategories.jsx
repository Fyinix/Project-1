import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tag, PlusCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminCategories = () => {
    const { toast } = useToast();

    const handleAddCategory = (e) => {
        e.preventDefault();
        toast({
            title: "🚧 Add Category Not Implemented",
            description: "You can request this feature in your next prompt! 🚀",
        });
    };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      <div className="md:col-span-1">
        <h2 className="text-2xl font-bold text-white mb-4">Add New Category</h2>
        <form onSubmit={handleAddCategory} className="bg-slate-800/70 rounded-xl p-6 space-y-4">
          <div>
            <Label htmlFor="name" className="text-white/80">Name</Label>
            <Input id="name" placeholder="Category Name" className="mt-1 bg-slate-700/50 border-slate-600 text-white" />
          </div>
           <div>
            <Label htmlFor="slug" className="text-white/80">Slug</Label>
            <Input id="slug" placeholder="category-slug" className="mt-1 bg-slate-700/50 border-slate-600 text-white" />
          </div>
           <div>
            <Label htmlFor="description" className="text-white/80">Description</Label>
            <Input id="description" placeholder="Optional description" className="mt-1 bg-slate-700/50 border-slate-600 text-white" />
          </div>
          <Button type="submit" className="w-full btn-primary font-bold">
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Category
          </Button>
        </form>
      </div>

      <div className="md:col-span-2">
         <h2 className="text-2xl font-bold text-white mb-4">Existing Categories</h2>
         <div className="bg-slate-800/70 rounded-xl p-6">
            <p className="text-center text-slate-400 py-12">
                No categories found.
            </p>
         </div>
      </div>
    </motion.div>
  );
};

export default AdminCategories;