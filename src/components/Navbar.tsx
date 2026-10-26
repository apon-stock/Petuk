import React, { useState } from 'react';
import { Logo } from './Logo';
import { Menu, X, UserCheck, LogOut } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onOpenLogin,
  onLogout,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fcfbf7]/90 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-8">
          {/* Zone 1 & 2 Left Aligned: Subtle branding logo placed directly next to navigation links as requested */}
          <div className="flex items-center gap-8 lg:gap-10">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg"
              aria-label="Bati Chalan Home"
            >
              <Logo size="md" />
            </button>

            {/* Zone 2: 4-5 Navigation links right next to branding logo */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
              <button
                onClick={() => handleNavClick('how-it-works')}
                className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-emerald-600/40"
              >
                How It Works
              </button>
              <button
                onClick={() => handleNavClick('daily-menu')}
                className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-emerald-600/40"
              >
                Daily Bowls
              </button>
              <button
                onClick={() => handleNavClick('campus-hubs')}
                className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-emerald-600/40"
              >
                Campus Hubs
              </button>
              <button
                onClick={() => handleNavClick('pilot-story')}
                className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-emerald-600/40"
              >
                KU Pilot
              </button>
              <button
                onClick={() => handleNavClick('faq')}
                className="hover:text-emerald-900 transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 decoration-emerald-600/40"
              >
                FAQ
              </button>
            </nav>
          </div>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('student-portal')}
                  className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-950 bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200/80 px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap"
                >
                  <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{user.name} (৳{user.walletBalance.toLocaleString()})</span>
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900 bg-stone-100 hover:bg-stone-200/70 border border-stone-200 rounded-xl transition-colors whitespace-nowrap"
                  title="Sign out of student account"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-950 active:scale-[0.98] rounded-xl shadow-sm transition-all whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-emerald-700"
              >
                Student Sign In
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fcfbf7] border-b border-stone-200 px-5 pt-3 pb-6 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-stone-700">
            <button
              onClick={() => handleNavClick('how-it-works')}
              className="text-left py-2 hover:text-emerald-900 transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => handleNavClick('daily-menu')}
              className="text-left py-2 hover:text-emerald-900 transition-colors"
            >
              Daily Bowls
            </button>
            <button
              onClick={() => handleNavClick('campus-hubs')}
              className="text-left py-2 hover:text-emerald-900 transition-colors"
            >
              Campus Hubs
            </button>
            <button
              onClick={() => handleNavClick('pilot-story')}
              className="text-left py-2 hover:text-emerald-900 transition-colors"
            >
              KU Pilot
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="text-left py-2 hover:text-emerald-900 transition-colors"
            >
              FAQ
            </button>
          </nav>
          <div className="pt-3 border-t border-stone-200">
            {user ? (
              <div className="flex flex-col gap-2">
                <div className="text-xs text-stone-500">
                  Signed in as <span className="font-semibold text-stone-800">{user.email}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full text-center py-2.5 text-xs font-semibold text-stone-700 bg-stone-100 rounded-xl"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full text-center py-2.5 text-xs font-semibold text-white bg-emerald-900 rounded-xl"
              >
                Student Sign In / Waitlist
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
