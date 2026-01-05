'use client';

import { cn, formatTimeAgo } from '@/lib/utils';
import { Avatar, Badge } from '@/components/ui';
import { ChannelIcon } from '@/components/ui/ChannelIcon';
import { Conversation, ChannelType, ConversationStatus } from '@/types';
import { Filter, SortAsc } from 'lucide-react';

interface ConversationListProps {
  conversations: Conversation[];
  selectedId?: string;
  onSelect: (conversation: Conversation) => void;
  filterChannel?: ChannelType;
}

const statusConfig: Record<ConversationStatus, { label: string; variant: 'success' | 'warning' | 'danger' | 'default' }> = {
  active: { label: 'Active', variant: 'success' },
  waiting: { label: 'Waiting', variant: 'warning' },
  resolved: { label: 'Resolved', variant: 'default' },
  missed: { label: 'Missed', variant: 'danger' },
};

export function ConversationList({ conversations, selectedId, onSelect, filterChannel }: ConversationListProps) {
  const filteredConversations = filterChannel
    ? conversations.filter((c) => c.channel === filterChannel)
    : conversations;

  const activeConversations = filteredConversations.filter((c) => c.status === 'active' || c.status === 'waiting');
  const otherConversations = filteredConversations.filter((c) => c.status !== 'active' && c.status !== 'waiting');

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">Conversations</h2>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors">
              <Filter size={16} />
            </button>
            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors">
              <SortAsc size={16} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="info">{activeConversations.length} Active</Badge>
          <Badge variant="warning">{filteredConversations.filter((c) => c.status === 'waiting').length} Waiting</Badge>
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {activeConversations.length > 0 && (
          <div>
            <div className="px-4 py-2 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider sticky top-0">
              Active Conversations
            </div>
            {activeConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isSelected={conversation.id === selectedId}
                onClick={() => onSelect(conversation)}
              />
            ))}
          </div>
        )}

        {otherConversations.length > 0 && (
          <div>
            <div className="px-4 py-2 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider sticky top-0">
              Previous Conversations
            </div>
            {otherConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isSelected={conversation.id === selectedId}
                onClick={() => onSelect(conversation)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ConversationItemProps {
  conversation: Conversation;
  isSelected: boolean;
  onClick: () => void;
}

function ConversationItem({ conversation, isSelected, onClick }: ConversationItemProps) {
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const statusInfo = statusConfig[conversation.status];

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100',
        isSelected && 'bg-blue-50 hover:bg-blue-50 border-l-2 border-l-blue-600'
      )}
    >
      <Avatar name={conversation.customer.name} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-medium text-gray-900 truncate">
            {conversation.customer.name}
          </span>
          <span className="text-xs text-gray-500 flex-shrink-0">
            {formatTimeAgo(conversation.updatedAt)}
          </span>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <ChannelIcon channel={conversation.channel} size="sm" />
          <Badge size="sm" variant={statusInfo.variant}>
            {statusInfo.label}
          </Badge>
          {conversation.priority === 'urgent' && (
            <Badge size="sm" variant="danger">Urgent</Badge>
          )}
          {conversation.priority === 'high' && (
            <Badge size="sm" variant="warning">High</Badge>
          )}
        </div>
        {lastMessage && (
          <p className="text-sm text-gray-600 truncate">
            {lastMessage.senderType === 'agent' && 'You: '}
            {lastMessage.content}
          </p>
        )}
        {conversation.customer.company && (
          <p className="text-xs text-gray-400 mt-1">
            {conversation.customer.company}
          </p>
        )}
      </div>
    </button>
  );
}
