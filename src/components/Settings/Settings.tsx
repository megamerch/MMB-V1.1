import React, { useState } from 'react';
import { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { User, Building, Mail, Phone } from 'lucide-react';
import { useAutoSave, AutoSaveIndicator } from '../../utils/autoSave';
import { useDebounce } from '../../hooks/useDebounce';

const Settings: React.FC = () => {
  const { profile } = useAuth();
  const { autoSaveState, withAutoSave } = useAutoSave();
  const [formData, setFormData] = useState({
    company_name: '',
    customer_name: '',
    email: '',
    phone: '',
  });
  const [initialLoad, setInitialLoad] = useState(true);

  // Update form data when profile loads
  useEffect(() => {
    if (profile) {
      setFormData({
        company_name: profile.company_name || '',
        customer_name: profile.customer_name || '',
        email: profile.email || '',
        phone: profile.phone || '',
      });
      setInitialLoad(false);
    }
  }, [profile]);

  // Auto-save function
  const saveProfile = async () => {
    if (!profile?.id) {
      console.warn('Profile not loaded, skipping auto-save');
      return;
    }
    
    await withAutoSave(async () => {
      const { error } = await supabase
        .from('profiles')
        .update({
          company_name: formData.company_name,
          customer_name: formData.customer_name,
          phone: formData.phone,
          updated_at: new Date().toISOString(),
        })
        .eq('id', profile.id);

      if (error) throw error;
    }, 'Profile settings');
  };

  // Debounced auto-save when form data changes
  useDebounce(
    () => {
      if (!initialLoad && profile?.id) {
        saveProfile();
      }
    },
    1000, // 1 second delay
    [formData.company_name, formData.customer_name, formData.phone]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="max-w-2xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 text-white" style={{ backgroundColor: '#000000' }}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Account Settings</h2>
              <p className="text-gray-100">Update your profile information</p>
            </div>
            <AutoSaveIndicator autoSaveState={autoSaveState} />
          </div>
        </div>

        <div className="p-6 space-y-6">
          {autoSaveState.status === 'error' && autoSaveState.error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              Auto-save failed: {autoSaveState.error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <Building className="h-4 w-4" />
                  <span>Company Name</span>
                </div>
              </label>
              <input
                type="text"
                name="company_name"
                id="company_name"
                value={formData.company_name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
              />
            </div>

            <div>
              <label htmlFor="customer_name" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>Customer Name</span>
                </div>
              </label>
              <input
                type="text"
                name="customer_name"
                id="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email Address</span>
                </div>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                disabled
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600"
              />
              <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Phone Number</span>
                </div>
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
              />
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-blue-800">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span className="text-sm font-medium">Auto-save is enabled</span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              Your changes are automatically saved as you type. No need to click a save button!
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Settings;