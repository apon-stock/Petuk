/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroLoginSection } from './components/HeroLoginSection';
import { HowItWorks } from './components/HowItWorks';
import { DailyMenu } from './components/DailyMenu';
import { CampusHubs } from './components/CampusHubs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { StudentPortalView } from './components/StudentPortalView';
import { ForgotPasswordModal } from './components/ForgotPasswordModal';
import { UserProfile, MenuItem } from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeView, setActiveView] = useState<'landing' | 'portal'>('landing');
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [loginHeroMode, setLoginHeroMode] = useState<'signin' | 'register'>('signin');

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setActiveView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveView('landing');
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'student-portal') {
      if (user) {
        setActiveView('portal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActiveView('landing');
        const heroElem = document.getElementById('hero');
        heroElem?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (activeView === 'portal') {
      setActiveView('landing');
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        elem?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const elem = document.getElementById(sectionId);
      elem?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenLogin = () => {
    if (user) {
      setActiveView('portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveView('landing');
      setLoginHeroMode('signin');
      const elem = document.getElementById('hero');
      elem?.scrollIntoView({ behavior: 'smooth' });
      const emailInput = document.getElementById('student-email');
      emailInput?.focus();
    }
  };

  const handleJoinWaitlist = (hubName: string) => {
    setActiveView('landing');
    setLoginHeroMode('register');
    const elem = document.getElementById('hero');
    elem?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectMeal = (meal: MenuItem) => {
    if (user) {
      setUser((prev) =>
        prev
          ? {
              ...prev,
              todayMeal: {
                ...prev.todayMeal,
                name: meal.name,
                description: meal.description,
                cook: meal.cookName,
              },
            }
          : null
      );
      setActiveView('portal');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveView('landing');
      const elem = document.getElementById('hero');
      elem?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf7] text-[#17201c] selection:bg-emerald-200 selection:text-emerald-950">
      
      {/* Top Bar with subtle branding logo next to navigation links */}
      <Navbar
        user={user}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeView === 'portal' && user ? (
          <StudentPortalView
            user={user}
            onLogout={handleLogout}
            onBackToLanding={() => setActiveView('landing')}
          />
        ) : (
          <>
            {/* Centerpiece Hero with Mascot above email input */}
            <HeroLoginSection
              onLoginSuccess={handleLoginSuccess}
              onOpenForgotPassword={() => setForgotPasswordOpen(true)}
              initialMode={loginHeroMode}
            />

            {/* How It Works (Prepaid batch schedule) */}
            <HowItWorks />

            {/* Daily Bowls & Taste of Home */}
            <DailyMenu onSelectMeal={handleSelectMeal} />

            {/* Campus Batch Network (Khulna Pilot & beyond) */}
            <CampusHubs onJoinWaitlist={handleJoinWaitlist} />

            {/* Student & Cook Reviews */}
            <Testimonials />

            {/* Frequently Asked Questions */}
            <FAQ />
          </>
        )}
      </main>

      {/* Minimalist Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenLogin={handleOpenLogin}
      />

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
        defaultEmail="shihabeliasapon@gmail.com"
      />

    </div>
  );
}
