import { useState, useEffect } from 'react';
import { User, LogOut, X, Smartphone } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const ANDROID_APK_URL =
  process.env.NEXT_PUBLIC_ANDROID_APP_URL ||
  'https://github.com/iamsanjaii/alreems-teacher-android/releases/download/v1.0.0/alreems-teacher.apk';

export default function Sidebar({ navItems, activeTab, setActiveTab, COLORS, isOpen = false, onClose }) {
  const { user, logout } = useAuth();
  const [isNativeApp, setIsNativeApp] = useState(false);

  useEffect(() => {
    setIsNativeApp(Boolean(typeof window !== 'undefined' && window.AlreemsNative?.isAvailable));
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
    }
  };

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-64 shadow-sm border-r border-gray-200 flex flex-col z-40 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: COLORS.background }}
      >
        {/* Logo + Mobile Close */}
        <div className="p-2 border-b border-gray-100 flex items-center justify-between lg:justify-center">
          <div className="flex items-center justify-center gap-3 flex-1">
            <img src="/assets/logo.png" alt="Al Reems Logo" style={{ width: 120, height: 60, objectFit: 'contain' }} />
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          )}
        </div>
        {/* Navigation */}
        <nav className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium"
                  style={
                    activeTab === item.id
                      ? {
                          backgroundColor: COLORS.secondary,
                          color: COLORS.background,
                          boxShadow: '0 4px 12px rgba(57, 73, 171, 0.15)',
                        }
                      : {
                          color: COLORS.text,
                        }
                  }
                  onMouseEnter={(e) => {
                    if (activeTab !== item.id) {
                      e.target.style.backgroundColor = '#F9FAFB';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== item.id) {
                      e.target.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
        {/* User Profile */}
        <div className="p-4 sm:p-6 border-t border-gray-100">
          <div className="flex items-center gap-3 p-3 sm:p-4 bg-gray-50 rounded-xl">
            <div 
              className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center overflow-hidden"
              style={{ 
                background: `linear-gradient(135deg, ${COLORS.secondary}, rgba(57, 73, 171, 0.7))`,
              }}
            >
              <User size={20} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate" style={{ color: COLORS.text }}>
                {user?.name || 'Teacher Name'}
              </p>
              <p 
                className="text-sm truncate" 
                style={{ 
                  color: COLORS.text,
                  maxWidth: '100%'
                }}
                title={user?.email || "teacher@example.com"}
              >
                {user?.email || "teacher@example.com"}
              </p>
            </div>
          </div>
          {!isNativeApp && (
            <a
              href={ANDROID_APK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <Smartphone size={16} />
              Download Android App
            </a>
          )}
          <button 
            onClick={handleLogout}
            className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 font-medium border"
            style={{ 
              backgroundColor: 'transparent',
              color: COLORS.primary,
              borderColor: COLORS.primary
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = COLORS.primary;
              e.target.style.color = COLORS.background;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = COLORS.primary;
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
