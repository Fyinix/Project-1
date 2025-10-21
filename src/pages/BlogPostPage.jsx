import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/customSupabaseClient';
import { Loader2, Calendar } from 'lucide-react';
import { Helmet } from 'react-helmet';

const BlogPostPage = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const canonicalUrl = `https://laser247ipl.com/blog/${slug}`;

    useEffect(() => {
        const fetchPost = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('posts')
                .select(`*`)
                .eq('slug', slug)
                .eq('status', 'published')
                .single();
            
            if (!error) {
                setPost(data);
            }
            setLoading(false);
        };
        fetchPost();
    }, [slug]);

    if(loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-red-950 to-slate-900">
                <Loader2 className="w-16 h-16 text-red-500 animate-spin" />
            </div>
        )
    }

    if(!post) {
         return (
            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-slate-900">
              <Header />
              <main className="container mx-auto px-4 py-24">
                 <div className="max-w-4xl mx-auto">
                    <div className="text-center text-white/70 py-20">
                        <p className="text-2xl">Post Not Found</p>
                        <p>Sorry, we couldn't find the post you're looking for.</p>
                        <Link to="/blog" className="mt-8 inline-block text-red-400 hover:text-red-300 transition-colors">Back to Blog</Link>
                    </div>
                 </div>
              </main>
              <Footer />
            </div>
        );
    }
    
    const seoTitle = `${post.title} | Laser247 Blog`;

  return (
    <>
    <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={post.meta_description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={post.meta_description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        {post.cover_image_url && <meta property="og:image" content={post.cover_image_url} />}
    </Helmet>
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-red-950 to-slate-900">
      <Header />
      <main className="container mx-auto px-4 py-24">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
            {post.cover_image_url && (
                <img src={post.cover_image_url} alt={post.title} className="w-full rounded-2xl mb-8 shadow-2xl" style={{aspectRatio: '16/9', objectFit: 'cover'}}/>
            )}
            <h1 className="text-4xl md:text-6xl font-black leading-tight gradient-text mb-4">{post.title}</h1>

            <div className="flex items-center gap-6 text-slate-400 mb-8">
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            <div
                className="prose prose-invert prose-lg max-w-none prose-h1:text-white prose-h2:text-white prose-h3:text-white prose-a:text-red-400 hover:prose-a:text-red-300 prose-strong:text-white"
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-12 pt-8 border-t border-slate-700">
                <Link to="/blog" className="text-red-400 hover:text-red-300 transition-colors font-semibold">&larr; Back to all posts</Link>
            </div>
        </motion.article>
      </main>
      <Footer />
    </div>
    </>
  );
};

export default BlogPostPage;