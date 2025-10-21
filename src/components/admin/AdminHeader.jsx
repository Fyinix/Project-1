import React from 'react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminHeader = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleNotificationsClick = () => {
    toast({
      title: "🚧 Coming Soon!",
      description: "Notification system is under construction.",
    });
  };

  const getInitials = (email) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 flex items-center justify-end px-6">
      <div className="flex items-center space-x-6">
        <button onClick={handleNotificationsClick} className="text-slate-400 hover:text-white transition-colors">
          <Bell className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-3">
          <Avatar>
            <AvatarImage src={user?.user_metadata?.avatar_url} />
            <AvatarFallback className="bg-red-500 text-white font-bold">
              {getInitials(user?.email)}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-white">{user?.email}</span>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;