'use client';

import { useState } from 'react';
import { cn, formatTimeAgo, formatDuration } from '@/lib/utils';
import { Avatar, Badge, Button, Input } from '@/components/ui';
import { ChannelIcon, getChannelLabel } from '@/components/ui/ChannelIcon';
import { Conversation, Message } from '@/types';
import {
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Send,
  Clock,
  PhoneOff,
  PhoneCall,
  Mic,
  MicOff,
  VideoOff,
  ScreenShare,
  Users,
  Tag,
  Star,
  Archive,
  Trash2,
} from 'lucide-react';

interface ConversationDetailProps {
  conversation: Conversation;
  onClose?: () => void;
}

export function ConversationDetail({ conversation }: ConversationDetailProps) {
  const [message, setMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const isLiveCall = (conversation.channel === 'phone' || conversation.channel === 'video') &&
                     conversation.status === 'active';

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={conversation.customer.name} size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-gray-900">{conversation.customer.name}</h2>
              <ChannelIcon channel={conversation.channel} size="sm" />
            </div>
            <p className="text-sm text-gray-500">{conversation.customer.company}</p>
            <p className="text-xs text-gray-400">{conversation.customer.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isLiveCall && (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                {conversation.channel === 'phone' ? 'On Call' : 'In Video'}
                {conversation.metadata.callDuration && (
                  <span className="ml-1">{formatDuration(conversation.metadata.callDuration)}</span>
                )}
              </div>
            </>
          )}
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Phone size={20} />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Video size={20} />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Live Call Controls (for phone/video calls) */}
      {isLiveCall && (
        <div className={cn(
          'px-6 py-4 flex items-center justify-center gap-4',
          conversation.channel === 'video' ? 'bg-gray-900' : 'bg-gray-100'
        )}>
          {conversation.channel === 'video' && (
            <>
              {/* Video call visualization */}
              <div className="w-full max-w-2xl aspect-video bg-gray-800 rounded-xl flex items-center justify-center relative">
                <Avatar name={conversation.customer.name} size="xl" />
                <div className="absolute bottom-4 right-4 w-32 aspect-video bg-gray-700 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-gray-400">You</span>
                </div>
                {conversation.metadata.participantCount && conversation.metadata.participantCount > 2 && (
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-2 py-1 bg-black/50 text-white text-xs rounded">
                    <Users size={14} />
                    {conversation.metadata.participantCount}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Call Controls */}
      {isLiveCall && (
        <div className="px-6 py-3 bg-gray-100 border-b border-gray-200 flex items-center justify-center gap-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              'p-3 rounded-full transition-colors',
              isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            )}
          >
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          {conversation.channel === 'video' && (
            <>
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={cn(
                  'p-3 rounded-full transition-colors',
                  !isVideoOn ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                )}
              >
                {isVideoOn ? <Video size={20} /> : <VideoOff size={20} />}
              </button>
              <button className="p-3 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
                <ScreenShare size={20} />
              </button>
            </>
          )}
          <button className="p-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors">
            <PhoneOff size={20} />
          </button>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Conversation start */}
        <div className="text-center">
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {getChannelLabel(conversation.channel)} conversation started {formatTimeAgo(conversation.startedAt)}
          </span>
        </div>

        {conversation.messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} customerName={conversation.customer.name} />
        ))}

        {/* Typing indicator */}
        {conversation.status === 'active' && conversation.channel === 'chat' && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Avatar name={conversation.customer.name} size="sm" />
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="px-6 py-4 border-t border-gray-200">
        {/* Quick Actions */}
        <div className="flex items-center gap-2 mb-3">
          <Badge size="sm" variant="outline" className="cursor-pointer hover:bg-gray-100">
            <Tag size={12} className="mr-1" /> Add Tag
          </Badge>
          <Badge size="sm" variant="outline" className="cursor-pointer hover:bg-gray-100">
            <Star size={12} className="mr-1" /> Mark VIP
          </Badge>
          <Badge size="sm" variant="outline" className="cursor-pointer hover:bg-gray-100">
            <Archive size={12} className="mr-1" /> Archive
          </Badge>
        </div>

        <div className="flex items-end gap-3">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Paperclip size={20} />
          </button>
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={1}
            />
          </div>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Smile size={20} />
          </button>
          <Button className="px-4">
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}

interface MessageBubbleProps {
  message: Message;
  customerName: string;
}

function MessageBubble({ message, customerName }: MessageBubbleProps) {
  const isAgent = message.senderType === 'agent';
  const isSystem = message.senderType === 'system';

  if (isSystem) {
    return (
      <div className="flex justify-center">
        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {message.content}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('flex items-end gap-2', isAgent && 'flex-row-reverse')}>
      <Avatar name={isAgent ? 'Agent' : customerName} size="sm" />
      <div
        className={cn(
          'max-w-[70%] px-4 py-2.5 rounded-2xl',
          isAgent
            ? 'bg-blue-600 text-white rounded-br-md'
            : 'bg-gray-100 text-gray-900 rounded-bl-md'
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        <p
          className={cn(
            'text-xs mt-1',
            isAgent ? 'text-blue-200' : 'text-gray-500'
          )}
        >
          {formatTimeAgo(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
