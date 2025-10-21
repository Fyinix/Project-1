import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';

import HomePage from '@/pages/HomePage';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminPosts from '@/pages/admin/AdminPosts';
import AdminPostEditor from '@/pages/admin/AdminPostEditor';
import AdminMedia from '@/pages/admin/AdminMedia';
import AdminCategories from '@/pages/admin/AdminCategories';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import NotFoundPage from '@/pages/NotFoundPage';

function App() {
  const location = useLocation();

  return (
    <>
      <Helmet>
        <title>Laser247 - Premier Sports Betting & Online Casino Platform</title>
        <meta name="description" content="Experience the thrill of sports betting on cricket, football, and premium casino games. Join Laser247 for live betting, exclusive promotions, and secure gaming." />
        <meta name="keywords" content="sports betting, cricket betting, football betting, online casino, live betting, IPL betting, blog" />
        <meta property="og:title" content="Laser247 - Premier Sports Betting & Online Casino" />
        <meta property="og:description" content="Join the ultimate betting platform for sports and casino games. Live betting, exclusive bonuses, and secure transactions." />
        <meta property="og:type" content="website" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </Helmet>
      
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="posts" element={<AdminPosts />} />
            <Route path="posts/new" element={<AdminPostEditor />} />
            <Route path="posts/edit/:id" element={<AdminPostEditor />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="categories" element={<AdminCategories />} />
          </Route>
          
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
      <Toaster />
    </>
  );
}

export default App;