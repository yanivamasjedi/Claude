// Channel types for different communication methods
export type ChannelType = 'phone' | 'video' | 'chat' | 'email' | 'sms' | 'social';

export type ConversationStatus = 'active' | 'waiting' | 'resolved' | 'missed';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  company?: string;
  location?: string;
  timezone?: string;
  tags: string[];
  createdAt: Date;
  lastContactedAt: Date;
  totalConversations: number;
  satisfaction?: number; // 1-5 rating
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'agent' | 'supervisor' | 'admin';
  status: 'online' | 'away' | 'busy' | 'offline';
  skills: string[];
  activeConversations: number;
  maxCapacity: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderType: 'customer' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  type: 'text' | 'file' | 'image' | 'audio' | 'system';
  attachments?: Attachment[];
  readAt?: Date;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface Conversation {
  id: string;
  channel: ChannelType;
  status: ConversationStatus;
  priority: Priority;
  customer: Customer;
  assignedAgent?: Agent;
  subject?: string;
  messages: Message[];
  startedAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  tags: string[];
  // Channel-specific metadata
  metadata: ConversationMetadata;
}

export interface ConversationMetadata {
  // Phone call specific
  callDuration?: number; // in seconds
  callRecordingUrl?: string;
  callTranscript?: string;
  // Video call specific
  videoRecordingUrl?: string;
  participantCount?: number;
  screenShareUsed?: boolean;
  // Chat specific
  pageUrl?: string;
  browserInfo?: string;
  // Email specific
  emailSubject?: string;
  emailThread?: string[];
  // Social specific
  platform?: 'twitter' | 'facebook' | 'instagram' | 'linkedin';
  postUrl?: string;
}

export interface ConversationFilter {
  channels?: ChannelType[];
  statuses?: ConversationStatus[];
  priorities?: Priority[];
  agentIds?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchQuery?: string;
}

export interface DashboardMetrics {
  totalConversations: number;
  activeConversations: number;
  waitingConversations: number;
  resolvedToday: number;
  averageResponseTime: number; // in seconds
  customerSatisfaction: number; // percentage
  conversationsByChannel: Record<ChannelType, number>;
  conversationsByHour: number[];
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  action: string;
}
