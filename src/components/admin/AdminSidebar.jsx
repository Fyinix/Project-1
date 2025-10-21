import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Image,
  Tags,
  LogOut,
  Home,
  Shield,
} from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: FileText, label: 'Posts', path: '/admin/posts' },
  { icon: Image, label: 'Media', path: '/admin/media' },
  { icon: Tags, label: 'Categories', path: '/admin/categories' },
];

const AdminSidebar = () => {
  const { signOut } = useAuth();

  return (
    <aside className="w-64 bg-slate-900/80 backdrop-blur-lg border-r border-slate-700/50 flex flex-col">
      <div className="p-6 text-center border-b border-slate-700/50">
        <Link to="/admin" className="flex items-center justify-center space-x-2">
          <Shield className="w-8 h-8 text-red-500"/>
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        </Link>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-red-500/20 text-red-400'
                  : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-6 border-t border-slate-700/50 space-y-4">
        <Link to="/" target="_blank" className="flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700/50 hover:text-white">
            <Home className="w-5 h-5 mr-3" />
            <span>View Site</span>
        </Link>
        <Button
          onClick={signOut}
          className="w-full flex items-center justify-center py-3 bg-red-600/80 hover:bg-red-600 text-white font-bold"
        >
          <LogOut className="w-5 h-5 mr-2" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;