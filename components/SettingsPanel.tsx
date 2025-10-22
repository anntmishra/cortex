'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings as SettingsIcon,
  X,
  User,
  Bell,
  Palette,
  Key,
  Database,
  Shield,
  Globe,
  Moon,
  Sun,
  Zap,
  Save,
  LogOut,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  HelpCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user?: any;
  onShowToast?: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export default function SettingsPanel({
  isOpen,
  onClose,
  user,
  onShowToast,
}: SettingsPanelProps) {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [activeTab, setActiveTab] = useState<'profile' | 'appearance' | 'notifications' | 'privacy' | 'data'>('profile');
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Profile Settings
  const [displayName, setDisplayName] = useState(user?.user_metadata?.full_name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState('');

  // Appearance Settings
  const [theme, setTheme] = useState<'dark' | 'light' | 'auto'>('dark');
  const [accentColor, setAccentColor] = useState('#6366f1');
  const [fontSize, setFontSize] = useState('medium');
  const [compactMode, setCompactMode] = useState(false);

  // Notification Settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [notifyOnConnection, setNotifyOnConnection] = useState(true);
  const [notifyOnReminder, setNotifyOnReminder] = useState(true);
  const [notifyOnShare, setNotifyOnShare] = useState(false);

  // Privacy Settings
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'private'>('private');
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [dataCollection, setDataCollection] = useState(true);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('cortex_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      
      // Profile
      if (settings.displayName) setDisplayName(settings.displayName);
      if (settings.bio) setBio(settings.bio);
      
      // Appearance
      if (settings.theme) setTheme(settings.theme);
      if (settings.accentColor) setAccentColor(settings.accentColor);
      if (settings.fontSize) setFontSize(settings.fontSize);
      if (settings.compactMode !== undefined) setCompactMode(settings.compactMode);
      
      // Notifications
      if (settings.emailNotifications !== undefined) setEmailNotifications(settings.emailNotifications);
      if (settings.pushNotifications !== undefined) setPushNotifications(settings.pushNotifications);
      if (settings.notifyOnConnection !== undefined) setNotifyOnConnection(settings.notifyOnConnection);
      if (settings.notifyOnReminder !== undefined) setNotifyOnReminder(settings.notifyOnReminder);
      if (settings.notifyOnShare !== undefined) setNotifyOnShare(settings.notifyOnShare);
      
      // Privacy
      if (settings.profileVisibility) setProfileVisibility(settings.profileVisibility);
      if (settings.analyticsEnabled !== undefined) setAnalyticsEnabled(settings.analyticsEnabled);
      if (settings.dataCollection !== undefined) setDataCollection(settings.dataCollection);
    }
  }, []);

  // Apply theme changes
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    } else if (theme === 'dark') {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      // Auto theme - check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      }
    }
  }, [theme]);

  // Apply accent color
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', accentColor);
  }, [accentColor]);

  // Apply font size
  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.classList.remove('text-sm', 'text-base', 'text-lg');
    
    if (fontSize === 'small') {
      htmlElement.classList.add('text-sm');
    } else if (fontSize === 'large') {
      htmlElement.classList.add('text-lg');
    } else {
      htmlElement.classList.add('text-base');
    }
  }, [fontSize]);

  // Apply compact mode
  useEffect(() => {
    if (compactMode) {
      document.documentElement.classList.add('compact-mode');
    } else {
      document.documentElement.classList.remove('compact-mode');
    }
  }, [compactMode]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/auth/login');
  };

  const handleSave = async () => {
    setSaving(true);
    
    // Save all settings to localStorage
    const settings = {
      displayName,
      bio,
      theme,
      accentColor,
      fontSize,
      compactMode,
      emailNotifications,
      pushNotifications,
      notifyOnConnection,
      notifyOnReminder,
      notifyOnShare,
      profileVisibility,
      analyticsEnabled,
      dataCollection,
    };
    
    localStorage.setItem('cortex_settings', JSON.stringify(settings));
    
    // Update user profile in Supabase if display name or bio changed
    try {
      if (displayName !== user?.user_metadata?.full_name) {
        await supabase.auth.updateUser({
          data: { full_name: displayName }
        });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    
    // Show success toast
    onShowToast?.('success', 'Settings saved successfully!');
  };

  const handleExportData = () => {
    // Implement data export
    onShowToast?.('info', 'Data export feature coming soon!');
  };

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = async () => {
    try {
      // Implement account deletion
      onShowToast?.('info', 'Account deletion feature coming soon!');
      setShowDeleteConfirm(false);
    } catch (error) {
      onShowToast?.('error', 'Failed to delete account. Please try again.');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'data', label: 'Data', icon: Database },
  ];

  const accentColors = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Purple', value: '#9333ea' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Yellow', value: '#f59e0b' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Cyan', value: '#06b6d4' },
  ];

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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-zinc-900 border-l border-zinc-800 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-gradient-to-br from-indigo-600/10 to-purple-600/10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                  <SettingsIcon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">Settings</h2>
                  <p className="text-xs text-gray-400">Manage your preferences</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center space-x-1 p-2 border-b border-zinc-800 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-transparent text-gray-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-4">Profile Information</h3>
                    
                    {/* Avatar */}
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                        {displayName?.charAt(0) || email?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-white transition-colors">
                          Change Avatar
                        </button>
                        <p className="text-xs text-gray-500 mt-1">JPG, PNG or GIF (max. 2MB)</p>
                      </div>
                    </div>

                    {/* Display Name */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Display Name
                      </label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="email"
                          value={email}
                          disabled
                          className="w-full pl-10 pr-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-gray-400 placeholder-gray-500 cursor-not-allowed"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>

                    {/* Bio */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Bio
                      </label>
                      <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us about yourself..."
                        rows={4}
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Appearance Tab */}
              {activeTab === 'appearance' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-4">Theme</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: 'dark', label: 'Dark', icon: Moon },
                        { value: 'light', label: 'Light', icon: Sun },
                        { value: 'auto', label: 'Auto', icon: Zap },
                      ].map((option) => {
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.value}
                            onClick={() => setTheme(option.value as any)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              theme === option.value
                                ? 'border-indigo-500 bg-indigo-600/10'
                                : 'border-zinc-700 bg-zinc-800 hover:border-zinc-600'
                            }`}
                          >
                            <Icon className={`w-6 h-6 mx-auto mb-2 ${
                              theme === option.value ? 'text-indigo-400' : 'text-gray-400'
                            }`} />
                            <p className={`text-sm font-medium ${
                              theme === option.value ? 'text-white' : 'text-gray-400'
                            }`}>
                              {option.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-4">Accent Color</h3>
                    <div className="grid grid-cols-4 gap-3">
                      {accentColors.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setAccentColor(color.value)}
                          className={`aspect-square rounded-lg border-2 transition-all ${
                            accentColor === color.value
                              ? 'border-white scale-110'
                              : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.value }}
                        >
                          {accentColor === color.value && (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color.value }} />
                              </div>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-4">Font Size</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {['small', 'medium', 'large'].map((size) => (
                        <button
                          key={size}
                          onClick={() => setFontSize(size)}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            fontSize === size
                              ? 'border-indigo-500 bg-indigo-600/10'
                              : 'border-zinc-700 bg-zinc-800 hover:border-zinc-600'
                          }`}
                        >
                          <p className={`font-medium capitalize ${
                            fontSize === size ? 'text-white' : 'text-gray-400'
                          } ${
                            size === 'small' ? 'text-sm' : size === 'large' ? 'text-lg' : ''
                          }`}>
                            {size}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                    <div>
                      <h4 className="text-sm font-medium text-white">Compact Mode</h4>
                      <p className="text-xs text-gray-400">Reduce spacing between elements</p>
                    </div>
                    <button
                      onClick={() => setCompactMode(!compactMode)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        compactMode ? 'bg-indigo-600' : 'bg-zinc-700'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          compactMode ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-300 mb-4">Notification Preferences</h3>
                  
                  {[
                    { label: 'Email Notifications', desc: 'Receive notifications via email', state: emailNotifications, setState: setEmailNotifications },
                    { label: 'Push Notifications', desc: 'Receive browser push notifications', state: pushNotifications, setState: setPushNotifications },
                    { label: 'Note Connections', desc: 'Notify when notes are connected', state: notifyOnConnection, setState: setNotifyOnConnection },
                    { label: 'Reminders', desc: 'Notify about upcoming events', state: notifyOnReminder, setState: setNotifyOnReminder },
                    { label: 'Shared Notes', desc: 'Notify when notes are shared with you', state: notifyOnShare, setState: setNotifyOnShare },
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                      <div>
                        <h4 className="text-sm font-medium text-white">{setting.label}</h4>
                        <p className="text-xs text-gray-400">{setting.desc}</p>
                      </div>
                      <button
                        onClick={() => setting.setState(!setting.state)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          setting.state ? 'bg-indigo-600' : 'bg-zinc-700'
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                            setting.state ? 'translate-x-6' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Privacy Tab */}
              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-300 mb-4">Privacy Settings</h3>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-zinc-800 rounded-lg">
                        <h4 className="text-sm font-medium text-white mb-3">Profile Visibility</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {['public', 'private'].map((visibility) => (
                            <button
                              key={visibility}
                              onClick={() => setProfileVisibility(visibility as any)}
                              className={`p-3 rounded-lg border-2 transition-all capitalize ${
                                profileVisibility === visibility
                                  ? 'border-indigo-500 bg-indigo-600/10 text-white'
                                  : 'border-zinc-700 text-gray-400 hover:border-zinc-600'
                              }`}
                            >
                              {visibility}
                            </button>
                          ))}
                        </div>
                      </div>

                      {[
                        { label: 'Analytics', desc: 'Help improve Cortex with usage data', state: analyticsEnabled, setState: setAnalyticsEnabled },
                        { label: 'Data Collection', desc: 'Allow anonymous data collection', state: dataCollection, setState: setDataCollection },
                      ].map((setting, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-zinc-800 rounded-lg">
                          <div>
                            <h4 className="text-sm font-medium text-white">{setting.label}</h4>
                            <p className="text-xs text-gray-400">{setting.desc}</p>
                          </div>
                          <button
                            onClick={() => setting.setState(!setting.state)}
                            className={`relative w-12 h-6 rounded-full transition-colors ${
                              setting.state ? 'bg-indigo-600' : 'bg-zinc-700'
                            }`}
                          >
                            <div
                              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                                setting.state ? 'translate-x-6' : 'translate-x-0.5'
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Data Tab */}
              {activeTab === 'data' && (
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-300 mb-4">Data Management</h3>
                  
                  <button
                    onClick={handleExportData}
                    className="w-full flex items-center justify-between p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <Download className="w-5 h-5 text-blue-400" />
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-white">Export Data</h4>
                        <p className="text-xs text-gray-400">Download all your notes and data</p>
                      </div>
                    </div>
                    <div className="text-gray-500 group-hover:text-gray-300">→</div>
                  </button>

                  <button className="w-full flex items-center justify-between p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group">
                    <div className="flex items-center space-x-3">
                      <Upload className="w-5 h-5 text-green-400" />
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-white">Import Data</h4>
                        <p className="text-xs text-gray-400">Import notes from other apps</p>
                      </div>
                    </div>
                    <div className="text-gray-500 group-hover:text-gray-300">→</div>
                  </button>

                  <button className="w-full flex items-center justify-between p-4 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors group">
                    <div className="flex items-center space-x-3">
                      <RefreshCw className="w-5 h-5 text-purple-400" />
                      <div className="text-left">
                        <h4 className="text-sm font-medium text-white">Sync Settings</h4>
                        <p className="text-xs text-gray-400">Manage data synchronization</p>
                      </div>
                    </div>
                    <div className="text-gray-500 group-hover:text-gray-300">→</div>
                  </button>

                  <div className="border-t border-zinc-800 pt-4 mt-6">
                    <h3 className="text-sm font-medium text-red-400 mb-4">Danger Zone</h3>
                    
                    <button
                      onClick={handleDeleteAccount}
                      className="w-full flex items-center justify-between p-4 bg-red-900/20 hover:bg-red-900/30 border border-red-800 rounded-lg transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <Trash2 className="w-5 h-5 text-red-400" />
                        <div className="text-left">
                          <h4 className="text-sm font-medium text-red-400">Delete Account</h4>
                          <p className="text-xs text-gray-400">Permanently delete your account and data</p>
                        </div>
                      </div>
                      <div className="text-red-500 group-hover:text-red-400">→</div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50 space-y-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white font-medium transition-colors"
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-gray-300 hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.div>

          {/* Delete Account Confirmation Modal */}
          <AnimatePresence>
            {showDeleteConfirm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-10"
                onClick={() => setShowDeleteConfirm(false)}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-zinc-900 border-2 border-red-800 rounded-xl p-6 max-w-md w-full"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-red-600/20 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">Delete Account</h3>
                      <p className="text-sm text-gray-400">This action cannot be undone</p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-6">
                    Are you sure you want to permanently delete your account? All your notes, folders, tags, and data will be permanently removed.
                  </p>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmDeleteAccount}
                      className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium transition-colors"
                    >
                      Delete Account
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
