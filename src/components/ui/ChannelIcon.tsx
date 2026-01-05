'use client';

import { cn } from '@/lib/utils';
import { ChannelType } from '@/types';
import {
  Phone,
  Video,
  MessageSquare,
  Mail,
  MessageCircle,
  Share2,
} from 'lucide-react';

interface ChannelIconProps {
  channel: ChannelType;
  size?: 'sm' | 'md' | 'lg';
  showBackground?: boolean;
  className?: string;
}

const channelConfig: Record<ChannelType, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  phone: { icon: Phone, color: 'text-green-600', bg: 'bg-green-100', label: 'Phone' },
  video: { icon: Video, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Video' },
  chat: { icon: MessageSquare, color: 'text-purple-600', bg: 'bg-purple-100', label: 'Live Chat' },
  email: { icon: Mail, color: 'text-orange-600', bg: 'bg-orange-100', label: 'Email' },
  sms: { icon: MessageCircle, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'SMS' },
  social: { icon: Share2, color: 'text-pink-600', bg: 'bg-pink-100', label: 'Social' },
};

export function ChannelIcon({ channel, size = 'md', showBackground = true, className }: ChannelIconProps) {
  const config = channelConfig[channel];
  const Icon = config.icon;

  const sizes = {
    sm: { wrapper: 'w-6 h-6', icon: 12 },
    md: { wrapper: 'w-8 h-8', icon: 16 },
    lg: { wrapper: 'w-10 h-10', icon: 20 },
  };

  if (showBackground) {
    return (
      <div
        className={cn(
          'rounded-lg flex items-center justify-center',
          sizes[size].wrapper,
          config.bg,
          className
        )}
        title={config.label}
      >
        <Icon size={sizes[size].icon} className={config.color} />
      </div>
    );
  }

  return <Icon size={sizes[size].icon} className={cn(config.color, className)} title={config.label} />;
}

export function getChannelLabel(channel: ChannelType): string {
  return channelConfig[channel].label;
}
