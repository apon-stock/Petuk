import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenLogin }) => {
  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-12 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-emerald-900/80">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <Logo size="md" />
            </div>
            <p className="text-xs text-stone-300 max-w-sm leading-relaxed">
              Home-cooked meals on a prepaid schedule for university students living away from home. Founded by Md Shihab Elias in Khulna, Bangladesh.
            </p>
            <div className="text-xs text-orange-400 font-medium">
              বাটি ভরা আহ্লাদ, মায়ের হাতের স্বাদ · Soulful Bowls. Stuffed with Love.
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('how-it-works')}
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('daily-menu')}
                  className="hover:text-white transition-colors"
                >
                  Daily Soulful Bowls
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('campus-hubs')}
                  className="hover:text-white transition-colors"
                >
                  Campus Batch Network
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('pilot-story')}
                  className="hover:text-white transition-colors"
                >
                  KU Pilot Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('faq')}
                  className="hover:text-white transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Campus Hubs */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Pilot & Campus Hubs
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Active pilot testing batch delivery at Khulna University (KU) within a 500m radius of campus halls. Expanding to Dhaka University, BUET, and CUET.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors"
              >
                Access Student Meal Portal &rarr;
              </button>
            </div>
          </div>

        </div>

        {/* Copyright & Meta */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Bati Chalan. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Khulna</span>
            <span>·</span>
            <span>Dhaka</span>
            <span>·</span>
            <span>Chattogram</span>
            <span>·</span>
            <span>Sylhet</span>
            <span>·</span>
            <span>Rajshahi</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
