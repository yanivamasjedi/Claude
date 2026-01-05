'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { ConversationList } from '@/components/conversations/ConversationList';
import { ConversationDetail } from '@/components/conversations/ConversationDetail';
import { CustomerProfile } from '@/components/customers/CustomerProfile';
import { DashboardView } from '@/components/analytics/DashboardView';
import { conversations } from '@/data/mock-data';
import { Conversation, ChannelType } from '@/types';

const viewTitles: Record<string, { title: string; subtitle?: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of all conversations' },
  inbox: { title: 'Unified Inbox', subtitle: 'All conversations across channels' },
  phone: { title: 'Phone Calls', subtitle: 'Voice conversations' },
  video: { title: 'Video Calls', subtitle: 'Video conversations' },
  chat: { title: 'Live Chat', subtitle: 'Website chat conversations' },
  email: { title: 'Email', subtitle: 'Email conversations' },
  sms: { title: 'SMS', subtitle: 'Text message conversations' },
  social: { title: 'Social Media', subtitle: 'Social platform conversations' },
  customers: { title: 'Customers', subtitle: 'Customer directory' },
  analytics: { title: 'Analytics', subtitle: 'Performance metrics and insights' },
  settings: { title: 'Settings', subtitle: 'Configure your preferences' },
};

export default function Home() {
  const [activeView, setActiveView] = useState('inbox');
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations.find((c) => c.status === 'active') || null
  );
  const [showCustomerProfile, setShowCustomerProfile] = useState(true);

  const handleViewChange = (view: string) => {
    setActiveView(view);
    setSelectedConversation(null);
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
  };

  const handleViewConversationFromDashboard = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    setActiveView('inbox');
  };

  const getFilterChannel = (): ChannelType | undefined => {
    const channelViews: ChannelType[] = ['phone', 'video', 'chat', 'email', 'sms', 'social'];
    if (channelViews.includes(activeView as ChannelType)) {
      return activeView as ChannelType;
    }
    return undefined;
  };

  const currentView = viewTitles[activeView] || { title: 'Inbox' };

  const renderMainContent = () => {
    if (activeView === 'dashboard') {
      return <DashboardView onViewConversation={handleViewConversationFromDashboard} />;
    }

    if (activeView === 'analytics') {
      return <DashboardView onViewConversation={handleViewConversationFromDashboard} />;
    }

    if (activeView === 'customers') {
      return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Customer Directory</h2>
            <p className="text-gray-500">Coming soon - View and manage all your customers</p>
          </div>
        </div>
      );
    }

    if (activeView === 'settings') {
      return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Settings</h2>
            <p className="text-gray-500">Coming soon - Configure your preferences</p>
          </div>
        </div>
      );
    }

    // Inbox or Channel-specific view
    return (
      <div className="flex-1 flex h-full overflow-hidden">
        <ConversationList
          conversations={conversations}
          selectedId={selectedConversation?.id}
          onSelect={handleSelectConversation}
          filterChannel={getFilterChannel()}
        />

        {selectedConversation ? (
          <>
            <ConversationDetail conversation={selectedConversation} />
            {showCustomerProfile && (
              <CustomerProfile
                customer={selectedConversation.customer}
                recentConversations={conversations.filter(
                  (c) => c.customer.id === selectedConversation.customer.id
                )}
              />
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                Select a conversation
              </h3>
              <p className="text-sm text-gray-500">
                Choose a conversation from the list to view details
              </p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeView={activeView} onViewChange={handleViewChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={currentView.title} subtitle={currentView.subtitle} />
        {renderMainContent()}
      </div>
    </div>
  );
}
