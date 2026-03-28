import { useState } from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/TopBar';
import { User, Bell, CreditCard, Shield, Sliders, Sun, Moon, Monitor, Globe, Eye, EyeOff, LogOut, ChevronRight, Trash2, Mail, Lock, Camera, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../lib/dataService';
import { supabase } from '../lib/supabaseClient';
import UserAvatar from '../components/UserAvatar';

const Settings = () => {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('Profile');
  const { theme, setTheme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Form State
  const [firstName, setFirstName] = useState(user?.user_metadata?.first_name || user?.user_metadata?.full_name?.split(' ')[0] || '');
  const [lastName, setLastName] = useState(user?.user_metadata?.last_name || user?.user_metadata?.full_name?.split(' ')[1] || '');
  const [bio, setBio] = useState(user?.user_metadata?.bio || '');

  const handleSaveProfile = async () => {
    if (!user) return;
    setIsUpdating(true);
    setMessage({ type: '', text: '' });

    const fullName = `${firstName} ${lastName}`.trim();

    try {
      // 1. Update Auth Metadata
      const { error: authError } = await supabase.auth.updateUser({
        data: { 
          full_name: fullName,
          first_name: firstName,
          last_name: lastName,
          bio: bio
        }
      });

      if (authError) throw authError;

      // 2. Update Public Profile Table
      const { error: profileError } = await dataService.updateProfile(user.id, {
        full_name: fullName
      });

      if (profileError) throw profileError;

      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      // Clear message after 3 seconds
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      console.error('Update Error:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to update profile.' });
    } finally {
      setIsUpdating(false);
    }
  };

  const profileInfo = {
    name: user?.user_metadata?.full_name || 'Jordan Henderson',
    email: user?.email || 'jordan.h@example.com',
    role: 'Product Designer',
    location: 'London, UK',
    avatar: user?.user_metadata?.avatar_url || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  };

  const tabs = [
    { name: 'Profile', icon: User },
    { name: 'Notifications', icon: Bell },
    { name: 'Billing', icon: CreditCard },
    { name: 'Security', icon: Shield },
    { name: 'Preferences', icon: Palette }, // Changed Sliders to Palette
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="w-full h-full p-6 lg:p-10"
    >
      <TopBar />

      <h2 className="text-3xl font-bold text-brand-black dark:text-white mb-8">Settings</h2>

      <div className="flex flex-col lg:flex-row gap-8 flex-1">

        {/* Settings Sidebar */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
          {tabs.map(({ name, icon: Icon }) => {
             const isActive = activeTab === name;
             return (
               <button
                 key={name}
                 onClick={() => setActiveTab(name)}
                 className={`flex items-center gap-3 w-full p-4 rounded-2xl text-left font-semibold transition-colors ${
                   isActive ? 'bg-white dark:bg-gray-800 shadow-sm text-brand-blue border border-gray-100 dark:border-gray-700' : 'text-gray-500 dark:text-gray-400 hover:text-brand-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                 }`}
               >
                 <Icon size={20} />
                 {name}
               </button>
             )
          })}

          <div className="mt-auto pt-4 border-t border-gray-50 dark:border-gray-700">
            <button
              onClick={signOut}
              className="flex items-center gap-3 w-full p-4 rounded-2xl text-left font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Settings Content Area */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-[32px] p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700 h-fit transition-colors">
          <h3 className="text-2xl font-bold text-brand-black dark:text-white mb-8 border-b border-gray-50 dark:border-gray-700 pb-6">{activeTab}</h3>

          {/* PROFILE TAB */}
          {activeTab === 'Profile' && (
            <div className="max-w-xl space-y-6">
              <div className="flex items-center gap-6 mb-8">
                <div className="relative group">
                  <UserAvatar
                    name={profileInfo.name}
                    email={profileInfo.email}
                    size="xl"
                    className="ring-4 ring-white dark:ring-gray-800"
                  />
                  <button className="absolute bottom-0 right-0 p-2 bg-brand-orange text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                    <Camera size={14} />
                  </button>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-brand-black dark:text-white mb-1">{firstName} {lastName}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Manage your public profile details</p>
                </div>
              </div>

              {message.text && (
                <div className={`p-4 rounded-xl text-sm font-bold ${
                  message.type === 'success' ? 'bg-green-50 text-green-600 dark:bg-green-900/30' : 'bg-red-50 text-red-600 dark:bg-red-900/30'
                }`}>
                  {message.text}
                </div>
              )}

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">First Name</label>
                  <input 
                    type="text" 
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-transparent dark:border-gray-600 rounded-xl py-3 px-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">Last Name</label>
                  <input 
                    type="text" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-transparent dark:border-gray-600 rounded-xl py-3 px-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all" 
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">Email Address</label>
                <input type="email" value={user?.email || ""} disabled className="w-full bg-gray-100 dark:bg-gray-800 border border-transparent dark:border-gray-700 rounded-xl py-3 px-4 text-gray-400 focus:outline-none cursor-not-allowed" />
              </div>
              <div>
                <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">Bio</label>
                <textarea 
                  rows={3} 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-700 border border-transparent dark:border-gray-600 rounded-xl py-3 px-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all resize-none" 
                />
              </div>
              <div className="pt-4">
                <button 
                  onClick={handleSaveProfile}
                  disabled={isUpdating}
                  className="bg-brand-lime text-black px-8 py-3 rounded-2xl text-sm font-bold shadow-sm hover:-translate-y-0.5 transition-transform disabled:opacity-50 disabled:transform-none"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'Notifications' && (
            <div className="max-w-xl space-y-2">
              <p className="text-gray-500 dark:text-gray-400 mb-6">Manage how you receive updates from myCourses LMS.</p>
              {[
                { title: "Email Notifications", desc: "Receive an email when new assignments are posted.", on: true },
                { title: "Course Updates", desc: "Get notified when a course you're enrolled in is updated.", on: true },
                { title: "Marketing Emails", desc: "Receive promotional offers and new course announcements from myCourses.", on: false },
                { title: "Community Messages", desc: "Get notified when someone replies to your discussion post.", on: true },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-5 border-b border-gray-50 dark:border-gray-700 last:border-0">
                  <div>
                    <h4 className="font-bold text-brand-black dark:text-white">{item.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                  </div>
                  <div className={`w-12 h-6 ${item.on ? 'bg-brand-lime' : 'bg-gray-200 dark:bg-gray-600'} rounded-full relative cursor-pointer shadow-inner transition-colors`}>
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all ${item.on ? 'right-0.5' : 'left-0.5'}`}></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* BILLING TAB */}
          {activeTab === 'Billing' && (
            <div className="max-w-xl space-y-6">
              <div className="bg-gradient-to-br from-brand-black to-gray-800 text-white rounded-2xl p-6">
                <p className="text-xs font-semibold opacity-70 mb-1">CURRENT PLAN</p>
                <h4 className="text-2xl font-black mb-1">Pro Learner</h4>
                <p className="text-sm opacity-70 mb-4">रू 999/month · Renews March 30, 2026</p>
                <button className="bg-brand-lime text-black text-sm font-bold px-6 py-2 rounded-xl hover:scale-105 transition-transform">Manage Plan</button>
              </div>

              <div>
                <h4 className="font-bold text-brand-black dark:text-white mb-4">Payment Method</h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-2xl flex items-center justify-between border border-gray-100 dark:border-gray-600">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white text-xs font-bold">VISA</div>
                    <div>
                      <p className="font-bold text-brand-black dark:text-white text-sm">•••• •••• •••• 4289</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">Expires 08/28</p>
                    </div>
                  </div>
                  <button className="text-brand-orange text-sm font-semibold hover:underline">Edit</button>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-brand-black dark:text-white mb-4">Invoice History</h4>
                {[
                  { date: "Feb 28, 2026", amount: "रू 999", status: "Paid" },
                  { date: "Jan 28, 2026", amount: "रू 999", status: "Paid" },
                  { date: "Dec 28, 2025", amount: "रू 999", status: "Paid" },
                ].map((inv, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-50 dark:border-gray-700 last:border-0">
                    <span className="text-sm text-gray-600 dark:text-gray-300">{inv.date}</span>
                    <span className="text-sm font-bold text-brand-black dark:text-white">{inv.amount}</span>
                    <span className="text-xs bg-brand-lime text-black px-3 py-1 rounded-lg font-bold">{inv.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'Security' && (
            <div className="max-w-xl space-y-6">
              <div>
                <h4 className="font-bold text-brand-black dark:text-white mb-4">Change Password</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">Current Password</label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} placeholder="Enter current password" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl py-3 px-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20" />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-brand-black dark:text-gray-200 block mb-2">New Password</label>
                    <div className="relative">
                      <input type={showNewPassword ? "text" : "password"} placeholder="Enter new password" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl py-3 px-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20" />
                      <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <button className="bg-brand-blue dark:bg-brand-orange text-white px-8 py-3 rounded-2xl text-sm font-bold hover:-translate-y-0.5 transition-transform">Update Password</button>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-brand-black dark:text-white">Two-Factor Authentication</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security to your account.</p>
                  </div>
                  <div className="w-12 h-6 bg-gray-200 dark:bg-gray-600 rounded-full relative cursor-pointer shadow-inner">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm"></div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                <h4 className="font-bold text-brand-black dark:text-white mb-2">Active Sessions</h4>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-2xl border border-gray-100 dark:border-gray-600 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-brand-black dark:text-white text-sm">MacBook Pro — Chrome</p>
                    <p className="text-xs text-gray-400">Kathmandu, NP · Current session</p>
                  </div>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
              </div>
            </div>
          )}

          {/* PREFERENCES TAB */}
          {activeTab === 'Preferences' && (
            <div className="max-w-xl space-y-6">
              <div>
                <h4 className="font-bold text-brand-black dark:text-white mb-4">Appearance</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { val: 'light', icon: Sun, label: 'Light' },
                    { val: 'dark', icon: Moon, label: 'Dark' },
                    { val: 'system', icon: Monitor, label: 'System' },
                  ].map(({ val, icon: Icon, label }) => (
                    <button
                      key={val}
                      onClick={() => setTheme(val)}
                      className={`flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all font-semibold text-sm ${
                        theme === val
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                          : 'border-gray-100 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}
                    >
                      <Icon size={24} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                <h4 className="font-bold text-brand-black dark:text-white mb-4">Language</h4>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 rounded-xl py-3 pl-12 pr-4 text-brand-black dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 appearance-none">
                    <option>English (US)</option>
                    <option>नेपाली</option>
                    <option>हिन्दी</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-brand-black dark:text-white">Autoplay Videos</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Automatically play the next lesson when current one ends.</p>
                  </div>
                  <div className="w-12 h-6 bg-brand-lime rounded-full relative cursor-pointer shadow-inner">
                    <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;
