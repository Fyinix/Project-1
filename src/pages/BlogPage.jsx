import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/customSupabaseClient';
import { Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet';

const BlogPostCard = ({ post }) => {
    return (
        <motion.div whileHover={{ y: -5 }} className="bg-slate-800/50 rounded-xl overflow-hidden shadow-lg card-hover">
            <Link to={`/blog/${post.slug}`} className="block">
                {post.cover_image_url && (
                    <img src={post.cover_image_url} alt={post.title} className="w-full h-56 object-cover" />
                )}
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2">{post.title}</h2>
                    <p className="text-slate-400 mb-4 line-clamp-3">{post.meta_description}</p>
                    <span className="text-red-400 font-semibold hover:text-red-300 transition-colors">Read More &rarr;</span>
                </div>
            </Link>
        </motion.div>
    );
};


const BlogPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const canonicalUrl = `https://laser247ipl.com/blog`;

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .eq('status', 'published')
                .order('created_at', { ascending: false });

            if (!error) {
                setPosts(data);
            }
            setLoading(false);
        };
        fetchPosts();
    }, []);

  return (
    <>
    <Helmet>
        <title>Blog - Latest News & Betting Tips | Laser247</title>
        <meta name="description" content="Explore the Laser247 blog for the latest sports betting news, analysis, and tips for cricket, football, and more. Stay ahead of the game with our expert insights." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Blog - Latest News & Betting Tips | Laser247" />
        <meta property="og:description" content="Stay updated with the latest sports betting news, tips, and analysis on the Laser247 blog." />
        <meta property="og:url" content={canonicalUrl} />
    </Helmet>
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-slate-900">
      <Header />
      <main className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black leading-tight gradient-text">
            Our Blog
          </h1>
          <p className="text-xl text-white/80 mt-4">
            Latest news, tips, and insights from the world of betting.
          </p>
        </motion.div>
        
        {loading ? (
             <div className="flex justify-center items-center py-20">
                <Loader2 className="w-16 h-16 text-red-500 animate-spin" />
            </div>
        ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map(post => <BlogPostCard key={post.id} post={post} />)}
            </div>
        ) : (
            <div className="text-center text-white/70 py-20">
                <p className="text-2xl">Coming Soon!</p>
                <p>Our blog is under construction. Check back later for exciting content.</p>
                <Link to="/" className="mt-8 inline-block text-red-400 hover:text-red-300 transition-colors">Go back to Home</Link>
            </div>
        )}

      </main>
      <Footer />
    </div>
    </>
  );
};

export default BlogPage;