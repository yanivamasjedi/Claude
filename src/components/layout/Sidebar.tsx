'use client';

import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui';
import { currentAgent } from '@/data/mock-data';
import {
  MessageSquare,
  Phone,
  Video,
  Mail,
  MessageCircle,
  Share2,
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Inbox,
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const mainNavItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'inbox', label: 'Inbox', icon: Inbox, badge: 8 },
];

const channelNavItems = [
  { id: 'phone', label: 'Phone Calls', icon: Phone },
  { id: 'video', label: 'Video Calls', icon: Video },
  { id: 'chat', label: 'Live Chat', icon: MessageSquare },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'sms', label: 'SMS', icon: MessageCircle },
  { id: 'social', label: 'Social', icon: Share2 },
];

const bottomNavItems = [
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
            <MessageSquare size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg">Unified</h1>
            <p className="text-xs text-gray-400">Conversations</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="mb-4">
          {mainNavItems.map((item) => (
            <NavItem
              key={item.id}
              {...item}
              isActive={activeView === item.id}
              onClick={() => onViewChange(item.id)}
            />
          ))}
        </div>

        <div className="pt-4 border-t border-gray-800">
          <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Channels
          </h3>
          {channelNavItems.map((item) => (
            <NavItem
              key={item.id}
              {...item}
              isActive={activeView === item.id}
              onClick={() => onViewChange(item.id)}
            />
          ))}
        </div>

        <div className="pt-4 border-t border-gray-800">
          {bottomNavItems.map((item) => (
            <NavItem
              key={item.id}
              {...item}
              isActive={activeView === item.id}
              onClick={() => onViewChange(item.id)}
            />
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <Avatar name={currentAgent.name} size="md" status={currentAgent.status} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{currentAgent.name}</p>
            <p className="text-xs text-gray-400 capitalize">{currentAgent.status}</p>
          </div>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}

interface NavItemProps {
  id: string;
  label: string;
  icon: React.ElementType;
  isActive: boolean;
  badge?: number;
  onClick: () => void;
}

function NavItem({ label, icon: Icon, isActive, badge, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        isActive
          ? 'bg-blue-600 text-white'
          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
      )}
    >
      <Icon size={20} />
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <span className="px-2 py-0.5 text-xs font-medium bg-red-500 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}
