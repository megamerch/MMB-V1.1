import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Package, Settings, Users, ShoppingBag, Plus, User, Building } from 'lucide-react';
import SubscriptionStatus from './Stripe/SubscriptionStatus';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, signOut, profile } = useAuth();
  const location = useLocation();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const navigation = [
    { name: 'New Order', href: '/orders/new', icon: Plus },
    { name: 'Order History', href: '/orders', icon: Package },
    { name: 'Products', href: '/products', icon: ShoppingBag },
    ...(profile?.is_admin ? [
      { name: 'User Management', href: '/admin/users', icon: Users },
      { name: 'Admin Portal', href: '/admin', icon: Users },
      { name: 'Debug Tools', href: '/debug', icon: Settings }
    ] : []),
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      {user && (
        <aside className="w-64 bg-black text-white flex flex-col">
          {/* Logo Section */}
          <div className="p-6 border-b border-gray-700">
            <Link to="/orders" className="flex flex-col items-center space-y-3">
              <img
                src="https://megamerchbranding.co.uk/cdn/shop/files/Mega_Merch_Branding_Logo.png?v=1731922319&width=300"
                alt="Mega Merch Branding Logo"
                className="h-16 w-auto"
              />
              <div className="text-center">
                <div className="text-lg font-bold text-white">DTF Transfer Portal</div>
                <div className="text-xs text-gray-300">Professional Ordering System</div>
              </div>
            </Link>
          </div>

          {/* User Profile Section */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-white truncate">{profile?.customer_name}</div>
                <div className="text-sm text-gray-300 truncate">{profile?.company_name}</div>
              </div>
            </div>

            {/* Subscription Status */}
            <div className="mb-4">
              <SubscriptionStatus />
            </div>

            {/* Total Meters Ordered */}
            {profile?.total_meters_ordered !== undefined && (
              <div className="bg-gray-800 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-gray-300">Total Ordered</span>
                  </div>
                  <div className="text-lg font-bold text-green-400">
                    {profile.total_meters_ordered.toFixed(1)}m
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 px-4 py-6">
            <div className="space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.href
                      ? item.name === 'Admin Portal' || item.name === 'User Management' || item.name === 'Debug Tools'
                        ? 'bg-gray-800 text-white border border-gray-600' 
                        : 'bg-green-600 text-white'
                      : item.name === 'Admin Portal' || item.name === 'User Management' || item.name === 'Debug Tools'
                        ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                        : 'text-gray-300 hover:text-white hover:bg-green-600'
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-gray-700 space-y-2">
            <Link
              to="/settings"
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/settings'
                  ? 'bg-gray-800 text-white border border-gray-600'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </Link>
            
            <button
              onClick={handleSignOut}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-red-600 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header (minimal for authenticated users, full for public) */}
        {!user && (
          <nav className="shadow-sm border-b border-gray-700" style={{ backgroundColor: '#000000' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-center items-center py-4">
                <Link to="/" className="flex flex-col items-center space-y-1">
                  <img 
                    src="https://megamerchbranding.co.uk/cdn/shop/files/Mega_Merch_Branding_Logo.png?v=1731922319&width=300" 
                    alt="Mega Merch Branding Logo" 
                    className="h-16 w-auto"
                  />
                  <span className="text-lg font-bold text-white">DTF Transfer Portal</span>
                </Link>
              </div>
            </div>
          </nav>
        )}

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;