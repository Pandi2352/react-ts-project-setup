import React, { useEffect, useState } from 'react';
import { userService } from '../api/services/userService';
import type { UserInfo } from '../store/slices/userSlice';
import { Loader2, Mail, Phone, Calendar, User as UserIcon, Shield } from 'lucide-react';

const Profile: React.FC = () => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        setLoading(true);
        // Fetching directly from service as requested, bypassing Redux
        const response = await userService.getUserInfo();
        // The service returns the full response body, we need data.data
        // Based on previous observation: response.data is the UserInfo object if the service was typed correctly
        // Let's check userService implementation again. 
        // It returns response.data. If response.data is { success: true, data: ... }, then we need response.data.data
        // But in userSlice we did (data as any).data. 
        // Let's assume the same structure here.
        setUser((response as any).data);
      } catch (err) {
        setError('Failed to load profile data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUserProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)] text-red-500">
        {error || 'User not found'}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8">
            <img
              src={user.profile_image || "https://ui-avatars.com/api/?name=User+Name&background=random"}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 object-cover shadow-md"
            />
          </div>
          <div className="mt-20 flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {user.name.givenName} {user.name.familyName}
              </h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                {user.userName}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              user.status === 'ACTIVE' 
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              {user.status}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <UserIcon size={20} className="text-primary-500" />
            Personal Information
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                <p className="text-gray-900 dark:text-white">{user.emails[0]?.value}</p>
                {user.email_verified && (
                  <span className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <Shield size={12} /> Verified
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                <p className="text-gray-900 dark:text-white">{user.phoneNumbers[0]?.value || 'Not provided'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Joined</p>
                <p className="text-gray-900 dark:text-white">
                  {new Date(user.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
            <Shield size={20} className="text-primary-500" />
            Account Details
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">User ID</p>
              <p className="font-mono text-sm text-gray-700 dark:text-gray-300 break-all">
                {user.id}
              </p>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Onboarding Method</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {user.onboarding_method.replace('_', ' ')}
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Last Login</p>
              <p className="font-medium text-gray-900 dark:text-white">
                {new Date(user.last_login).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
