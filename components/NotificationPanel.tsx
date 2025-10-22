'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  X,
  Check,
  Trash2,
  Clock,
  AlertCircle,
  Info,
  CheckCircle,
  Star,
  Tag,
  Folder,
  Users,
  Calendar,
  Settings,
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'reminder' | 'activity';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
  icon?: string;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userId?: string;
}

export default function NotificationPanel({
  isOpen,
  onClose,
  userId,
}: NotificationPanelProps) {
  const supabase = createClientComponentClient();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  // Load notifications from localStorage on mount
  useEffect(() => {
    const deletedIds = JSON.parse(localStorage.getItem('cortex_deleted_notifications') || '[]');
    const readIds = JSON.parse(localStorage.getItem('cortex_read_notifications') || '[]');
    
    const welcomeNotification = {
      id: 'welcome',
      type: 'info' as const,
      title: '💜 Hi from the Cortex Team!',
      message: 'Welcome to Cortex! We\'re thrilled to have you here. This is your intelligent note-taking companion designed to help you think better and connect ideas effortlessly. Happy note-taking! ✨',
      timestamp: new Date(),
      read: readIds.includes('welcome'), // Check if it was marked as read
    };

    // Only show welcome notification if it hasn't been deleted
    if (!deletedIds.includes('welcome')) {
      setNotifications([welcomeNotification]);
    }
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filteredNotifications =
    filter === 'unread'
      ? notifications.filter((n) => !n.read)
      : notifications;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case 'reminder':
        return <Clock className="w-5 h-5 text-blue-400" />;
      case 'activity':
        return <Info className="w-5 h-5 text-purple-400" />;
      default:
        return <Bell className="w-5 h-5 text-gray-400" />;
    }
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  const markAsRead = (id: string) => {
    // Update state
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    
    // Persist read status in localStorage
    const readIds = JSON.parse(localStorage.getItem('cortex_read_notifications') || '[]');
    if (!readIds.includes(id)) {
      readIds.push(id);
      localStorage.setItem('cortex_read_notifications', JSON.stringify(readIds));
    }
  };

  const markAllAsRead = () => {
    // Update state
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    
    // Persist all read statuses in localStorage
    const allIds = notifications.map(n => n.id);
    const readIds = JSON.parse(localStorage.getItem('cortex_read_notifications') || '[]');
    const updatedReadIds = [...new Set([...readIds, ...allIds])];
    localStorage.setItem('cortex_read_notifications', JSON.stringify(updatedReadIds));
  };

  const deleteNotification = (id: string) => {
    // Remove from state
    setNotifications(notifications.filter((n) => n.id !== id));
    
    // Persist deletion in localStorage
    const deletedIds = JSON.parse(localStorage.getItem('cortex_deleted_notifications') || '[]');
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      localStorage.setItem('cortex_deleted_notifications', JSON.stringify(deletedIds));
    }
  };

  const clearAll = () => {
    // Get all notification IDs
    const allIds = notifications.map(n => n.id);
    
    // Remove all from state
    setNotifications([]);
    
    // Persist all deletions in localStorage
    const deletedIds = JSON.parse(localStorage.getItem('cortex_deleted_notifications') || '[]');
    const updatedDeletedIds = [...new Set([...deletedIds, ...allIds])];
    localStorage.setItem('cortex_deleted_notifications', JSON.stringify(updatedDeletedIds));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-96 bg-zinc-900 border-l border-zinc-800 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-gradient-to-br from-blue-600/10 to-purple-600/10">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Bell className="w-5 h-5 text-blue-400" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Notifications</h2>
                  <p className="text-xs text-gray-400">
                    {unreadCount} unread
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-800 text-gray-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filter === 'unread'
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-800 text-gray-400 hover:text-white'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
              </div>
              {notifications.length > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Mark all read
                </button>
              )}
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <Bell className="w-16 h-16 text-gray-600 mb-4" />
                  <h3 className="text-lg font-medium text-gray-400 mb-2">
                    {filter === 'unread'
                      ? 'No unread notifications'
                      : 'No notifications'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {filter === 'unread'
                      ? "You're all caught up!"
                      : "You'll see notifications here when you have activity."}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-zinc-800">
                  {filteredNotifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      className={`p-4 hover:bg-zinc-800/50 transition-colors ${
                        !notification.read ? 'bg-blue-600/5' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-sm font-medium text-white truncate">
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 ml-2 mt-1.5" />
                            )}
                          </div>
                          <p className="text-sm text-gray-400 mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">
                              {getTimeAgo(notification.timestamp)}
                            </span>
                            <div className="flex items-center space-x-2">
                              {!notification.read && (
                                <button
                                  onClick={() => markAsRead(notification.id)}
                                  className="p-1 hover:bg-zinc-700 rounded transition-colors text-gray-400 hover:text-white"
                                  title="Mark as read"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                onClick={() => deleteNotification(notification.id)}
                                className="p-1 hover:bg-zinc-700 rounded transition-colors text-gray-400 hover:text-red-400"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          {notification.actionUrl && (
                            <a
                              href={notification.actionUrl}
                              className="inline-block mt-2 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                            >
                              View details →
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
                <button
                  onClick={clearAll}
                  className="w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
                >
                  Clear All Notifications
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
