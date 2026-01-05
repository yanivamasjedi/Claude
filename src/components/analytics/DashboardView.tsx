'use client';

import { Card, CardContent, CardHeader, Badge } from '@/components/ui';
import { ChannelIcon } from '@/components/ui/ChannelIcon';
import { DashboardMetrics, ChannelType, Conversation } from '@/types';
import { dashboardMetrics, conversations, agents } from '@/data/mock-data';
import { Avatar } from '@/components/ui';
import { formatTimeAgo } from '@/lib/utils';
import {
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Clock,
  CheckCircle2,
  Users,
  Headphones,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

interface DashboardViewProps {
  onViewConversation: (conversation: Conversation) => void;
}

export function DashboardView({ onViewConversation }: DashboardViewProps) {
  const metrics = dashboardMetrics;
  const activeConversations = conversations.filter(c => c.status === 'active' || c.status === 'waiting');
  const urgentConversations = conversations.filter(c => c.priority === 'urgent' || c.priority === 'high');

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Active Conversations"
            value={metrics.activeConversations}
            icon={<MessageSquare className="text-blue-600" size={24} />}
            trend={{ value: 12, isUp: true }}
            bgColor="bg-blue-50"
          />
          <MetricCard
            title="Waiting Response"
            value={metrics.waitingConversations}
            icon={<Clock className="text-yellow-600" size={24} />}
            trend={{ value: 3, isUp: false }}
            bgColor="bg-yellow-50"
          />
          <MetricCard
            title="Resolved Today"
            value={metrics.resolvedToday}
            icon={<CheckCircle2 className="text-green-600" size={24} />}
            trend={{ value: 8, isUp: true }}
            bgColor="bg-green-50"
          />
          <MetricCard
            title="Avg Response Time"
            value={`${metrics.averageResponseTime}s`}
            icon={<Headphones className="text-purple-600" size={24} />}
            trend={{ value: 15, isUp: false }}
            bgColor="bg-purple-50"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations by Channel */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Conversations by Channel</h3>
                <span className="text-sm text-gray-500">Last 7 days</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(Object.entries(metrics.conversationsByChannel) as [ChannelType, number][]).map(([channel, count]) => {
                  const total = Object.values(metrics.conversationsByChannel).reduce((a, b) => a + b, 0);
                  const percentage = Math.round((count / total) * 100);
                  return (
                    <ChannelBar
                      key={channel}
                      channel={channel}
                      count={count}
                      percentage={percentage}
                    />
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-gray-900">Customer Satisfaction</h3>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-4">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#22c55e"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(metrics.customerSatisfaction / 100) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">
                      {metrics.customerSatisfaction}%
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500">Based on 1,247 responses</p>
                <div className="flex items-center gap-1 mt-2 text-green-600">
                  <TrendingUp size={16} />
                  <span className="text-sm font-medium">+2.3% from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Urgent/High Priority */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="text-red-500" size={20} />
                  <h3 className="font-semibold text-gray-900">Priority Conversations</h3>
                </div>
                <Badge variant="danger">{urgentConversations.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {urgentConversations.slice(0, 4).map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => onViewConversation(conv)}
                    className="w-full px-6 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <Avatar name={conv.customer.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{conv.customer.name}</p>
                      <p className="text-sm text-gray-500 truncate">{conv.subject}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChannelIcon channel={conv.channel} size="sm" />
                      <Badge size="sm" variant={conv.priority === 'urgent' ? 'danger' : 'warning'}>
                        {conv.priority}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
              {urgentConversations.length > 4 && (
                <div className="px-6 py-3 border-t border-gray-100">
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    View all priority conversations
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Team Activity */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="text-blue-500" size={20} />
                  <h3 className="font-semibold text-gray-900">Team Activity</h3>
                </div>
                <span className="text-sm text-gray-500">{agents.filter(a => a.status === 'online').length} online</span>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className="px-6 py-3 flex items-center gap-3"
                  >
                    <Avatar name={agent.name} size="sm" status={agent.status} />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">{agent.name}</p>
                      <p className="text-sm text-gray-500 capitalize">{agent.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {agent.activeConversations}/{agent.maxCapacity}
                      </p>
                      <p className="text-xs text-gray-500">conversations</p>
                    </div>
                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          agent.activeConversations >= agent.maxCapacity
                            ? 'bg-red-500'
                            : agent.activeConversations >= agent.maxCapacity * 0.8
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${(agent.activeConversations / agent.maxCapacity) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Timeline */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeConversations.slice(0, 5).map((conv, index) => {
                const lastMessage = conv.messages[conv.messages.length - 1];
                return (
                  <div key={conv.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <ChannelIcon channel={conv.channel} size="md" />
                      {index < 4 && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">{conv.customer.name}</span>
                        <span className="text-sm text-gray-500">
                          started a {conv.channel} conversation
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        {lastMessage?.content.slice(0, 100)}
                        {lastMessage && lastMessage.content.length > 100 ? '...' : ''}
                      </p>
                      <p className="text-xs text-gray-400">{formatTimeAgo(conv.startedAt)}</p>
                    </div>
                    <button
                      onClick={() => onViewConversation(conv)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium self-start"
                    >
                      View
                    </button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  trend: { value: number; isUp: boolean };
  bgColor: string;
}

function MetricCard({ title, value, icon, trend, bgColor }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
            <div className={`flex items-center gap-1 mt-2 ${trend.isUp ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span className="text-sm font-medium">{trend.value}%</span>
              <span className="text-sm text-gray-500">vs last week</span>
            </div>
          </div>
          <div className={`p-3 rounded-xl ${bgColor}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface ChannelBarProps {
  channel: ChannelType;
  count: number;
  percentage: number;
}

function ChannelBar({ channel, count, percentage }: ChannelBarProps) {
  const colors: Record<ChannelType, string> = {
    phone: 'bg-green-500',
    video: 'bg-blue-500',
    chat: 'bg-purple-500',
    email: 'bg-orange-500',
    sms: 'bg-yellow-500',
    social: 'bg-pink-500',
  };

  const labels: Record<ChannelType, string> = {
    phone: 'Phone Calls',
    video: 'Video Calls',
    chat: 'Live Chat',
    email: 'Email',
    sms: 'SMS',
    social: 'Social Media',
  };

  return (
    <div className="flex items-center gap-4">
      <div className="w-28 flex items-center gap-2">
        <ChannelIcon channel={channel} size="sm" />
        <span className="text-sm text-gray-700">{labels[channel]}</span>
      </div>
      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colors[channel]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="w-20 text-right">
        <span className="text-sm font-medium text-gray-900">{count}</span>
        <span className="text-xs text-gray-500 ml-1">({percentage}%)</span>
      </div>
    </div>
  );
}
