'use client';

import { Avatar, Badge, Card, CardContent, CardHeader } from '@/components/ui';
import { Customer, Conversation } from '@/types';
import { ChannelIcon } from '@/components/ui/ChannelIcon';
import { formatTimeAgo } from '@/lib/utils';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Building2,
  Star,
  MessageSquare,
  Calendar,
  ExternalLink,
  Edit,
} from 'lucide-react';

interface CustomerProfileProps {
  customer: Customer;
  recentConversations?: Conversation[];
}

export function CustomerProfile({ customer, recentConversations = [] }: CustomerProfileProps) {
  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 overflow-y-auto">
      {/* Customer Header */}
      <div className="p-6 bg-white border-b border-gray-200">
        <div className="flex items-start justify-between mb-4">
          <Avatar name={customer.name} size="xl" />
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Edit size={16} />
          </button>
        </div>
        <h2 className="font-semibold text-lg text-gray-900">{customer.name}</h2>
        {customer.company && (
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <Building2 size={14} />
            {customer.company}
          </p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {customer.tags.map((tag) => (
            <Badge key={tag} size="sm" variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="p-4 bg-white border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Contact Information
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Mail size={16} className="text-gray-400" />
            <span className="text-gray-700">{customer.email}</span>
          </div>
          {customer.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="text-gray-400" />
              <span className="text-gray-700">{customer.phone}</span>
            </div>
          )}
          {customer.location && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-gray-400" />
              <span className="text-gray-700">{customer.location}</span>
            </div>
          )}
          {customer.timezone && (
            <div className="flex items-center gap-3 text-sm">
              <Clock size={16} className="text-gray-400" />
              <span className="text-gray-700">{customer.timezone}</span>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="p-4 bg-white border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Customer Stats
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<MessageSquare size={16} />}
            label="Conversations"
            value={customer.totalConversations.toString()}
          />
          <StatCard
            icon={<Star size={16} />}
            label="Satisfaction"
            value={customer.satisfaction ? `${customer.satisfaction}/5` : 'N/A'}
          />
          <StatCard
            icon={<Calendar size={16} />}
            label="Customer Since"
            value={new Date(customer.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          />
          <StatCard
            icon={<Clock size={16} />}
            label="Last Contact"
            value={formatTimeAgo(customer.lastContactedAt)}
          />
        </div>
      </div>

      {/* Recent Conversations */}
      <div className="p-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Recent Conversations
        </h3>
        <div className="space-y-2">
          {recentConversations.length > 0 ? (
            recentConversations.slice(0, 5).map((conv) => (
              <div
                key={conv.id}
                className="p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <ChannelIcon channel={conv.channel} size="sm" />
                  <span className="text-sm font-medium text-gray-900 truncate flex-1">
                    {conv.subject || 'No subject'}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  {formatTimeAgo(conv.updatedAt)}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 text-center py-4">
              No recent conversations
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <div className="text-gray-400 mb-1">{icon}</div>
      <p className="text-lg font-semibold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
