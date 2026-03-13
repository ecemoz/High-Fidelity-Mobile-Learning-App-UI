import React from 'react';
import { TopAppBar } from '../components/Layout';
import { Avatar } from '../components/ui-kit';
import { Button } from '../components/Button';
import { useAppContext } from '../context';
import { Card } from '../components/Card';
import { Settings, Bell, CircleHelp, LogOut, ChevronRight, Edit2 } from 'lucide-react';
import { useNavigate } from 'react-router';

export function ProfileScreen() {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className="flex h-full flex-col bg-[#FCF8F8]">
      <TopAppBar title="Profile" />

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="relative">
            <Avatar src={user.avatar} size={100} className="mb-4 shadow-[0_8px_30px_rgba(245,175,175,0.2)]" />
            <button className="absolute bottom-4 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5AFAF] text-white shadow-md border-2 border-[#FCF8F8]">
              <Edit2 size={14} />
            </button>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#3B3232]">{user.name}</h2>
          <p className="text-[15px] text-[#9B8F8F] font-medium">{user.email}</p>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[#9B8F8F] px-2">Account</h3>
            <Card variant="white" className="overflow-hidden p-0 border-[#F9DFDF]/50">
              <ProfileItem icon={<Settings size={20} />} label="Account Settings" />
              <div className="h-px bg-[#F9DFDF]/50 ml-12" />
              <ProfileItem icon={<Bell size={20} />} label="Notifications" />
            </Card>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[#9B8F8F] px-2">Support</h3>
            <Card variant="white" className="overflow-hidden p-0 border-[#F9DFDF]/50">
              <ProfileItem icon={<CircleHelp size={20} />} label="Help Center" />
              <div className="h-px bg-[#F9DFDF]/50 ml-12" />
              <ProfileItem icon={<span className="text-xl font-serif font-bold">L</span>} label="About Lumi" />
            </Card>
          </div>
        </div>

        <div className="mt-12 mb-8">
          <Button variant="muted" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50" onClick={handleLogout}>
            <LogOut size={18} className="mr-2" /> Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex w-full items-center justify-between p-4 transition-colors hover:bg-[#FBEFEF]/50 active:bg-[#FBEFEF]">
      <div className="flex items-center gap-4 text-[#3B3232]">
        <div className="text-[#9B8F8F]">{icon}</div>
        <span className="text-[17px] font-bold">{label}</span>
      </div>
      <ChevronRight className="h-5 w-5 text-[#9B8F8F]" />
    </button>
  );
}
