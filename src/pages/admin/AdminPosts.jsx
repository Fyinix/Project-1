import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2, Eye, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const AdminPosts = () => {
  const { toast } = useToast();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('id, title, created_at, status, slug')
        .order('created_at', { ascending: false });

      if (error) {
        toast({
          title: "Error fetching posts",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setPosts(data);
      }
      setLoading(false);
    };

    fetchPosts();
  }, [toast]);

  const handleDelete = async (postId) => {
    const { error } = await supabase.from('posts').delete().eq('id', postId);
    if (error) {
      toast({
        title: "Error deleting post",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setPosts(posts.filter(p => p.id !== postId));
      toast({
        title: "Post deleted successfully",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Manage Posts</h1>
        <Link to="/admin/posts/new">
          <Button className="btn-primary text-white font-bold">
            <PlusCircle className="w-5 h-5 mr-2" />
            Create New Post
          </Button>
        </Link>
      </div>
      
      <div className="bg-slate-800/70 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-12 h-12 text-red-500 animate-spin" />
          </div>
        ) : posts.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="p-4 font-bold">Title</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold">Created At</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-slate-700/50 last:border-b-0 hover:bg-slate-800 transition-colors">
                  <td className="p-4 font-medium">{post.title}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${post.status === 'published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="p-4 text-slate-400">{new Date(post.created_at).toLocaleDateString()}</td>
                  <td className="p-4 flex justify-end items-center gap-2">
                    <Link to={`/blog/${post.slug}`} target="_blank">
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Eye className="w-4 h-4" /></Button>
                    </Link>
                    <Link to={`/admin/posts/edit/${post.id}`}>
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Edit className="w-4 h-4" /></Button>
                    </Link>
                    <Button variant="ghost" size="icon" className="text-red-500/80 hover:text-red-500" onClick={() => handleDelete(post.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-slate-400 py-24">
            No posts found. Start by creating a new one!
          </p>
        )}
      </div>

    </motion.div>
  );
};

export default AdminPosts;