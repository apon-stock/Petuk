import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Wallet, Utensils, Clock, MapPin, Calendar, CheckCircle2, AlertCircle, Plus, ChevronRight, ArrowLeft } from 'lucide-react';

interface StudentPortalViewProps {
  user: UserProfile;
  onLogout: () => void;
  onBackToLanding: () => void;
}

export const StudentPortalView: React.FC<StudentPortalViewProps> = ({
  user,
  onLogout,
  onBackToLanding,
}) => {
  const [wallet, setWallet] = useState(user.walletBalance);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('1500');
  const [topUpSuccess, setTopUpSuccess] = useState(false);
  const [isMealPaused, setIsMealPaused] = useState(false);
  const [selectedPreference, setSelectedPreference] = useState<'standard' | 'extra_rice' | 'less_spice'>('standard');

  const handleTopUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(topUpAmount, 10);
    if (!isNaN(amount) && amount > 0) {
      setWallet((prev) => prev + amount);
      setTopUpSuccess(true);
      setTimeout(() => {
        setTopUpSuccess(false);
        setShowTopUpModal(false);
      }, 1200);
    }
  };

  return (
    <section id="student-portal" className="py-12 bg-white/60 min-h-[85vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb / Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-stone-200 gap-4">
          <div>
            <button
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 mb-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Explore Public Landing Page</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-emerald-950 font-serif-brand">
              Welcome back, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {user.campus} · {user.hallOrHostel}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTopUpModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-950 rounded-xl transition-all shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Top Up Wallet</span>
            </button>
            <button
              onClick={onLogout}
              className="px-3.5 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 bg-stone-100 rounded-xl transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          
          {/* Card 1: Prepaid Wallet */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-emerald-700" />
                Prepaid Meal Credit
              </span>
              <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                Active Plan
              </span>
            </div>
            <div className="text-3xl font-bold text-emerald-950 tabular-nums">
              ৳{wallet.toLocaleString()}
            </div>
            <p className="text-xs text-stone-500">
              Approx. <strong className="text-stone-800 font-semibold">{Math.floor(wallet / 140)} meals remaining</strong> (৳140 per batch bowl).
            </p>
          </div>

          {/* Card 2: Today's Batch Schedule */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-orange-600" />
                Today's Lunch Batch
              </span>
              <span className="text-[11px] text-orange-700 font-semibold bg-orange-50 px-2 py-0.5 rounded-md">
                1:30 PM Arrival
              </span>
            </div>
            <div className="text-lg font-bold text-emerald-950 truncate">
              {isMealPaused ? 'Meal Paused for Today' : 'Batch #KU-04 Confirmed'}
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span>{user.todayMeal.hubLocation}</span>
            </p>
          </div>

          {/* Card 3: Batching & Cook Verification */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-stone-500 text-xs font-medium">
              <span className="flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-emerald-700" />
                Home Kitchen Source
              </span>
              <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                Audited 100%
              </span>
            </div>
            <div className="text-lg font-bold text-emerald-950 truncate">
              {user.todayMeal.cook}
            </div>
            <p className="text-xs text-stone-500">
              4:1 batch delivery grouped with 3 fellow hall residents.
            </p>
          </div>

        </div>

        {/* Main Section: Today's Hot Bowl & Customization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Today's Meal Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">
                  Today's Soulful Bowl
                </span>
                <h2 className="text-xl font-bold text-emerald-950 mt-1">
                  {user.todayMeal.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsMealPaused(!isMealPaused)}
                className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-colors ${
                  isMealPaused
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {isMealPaused ? 'Resume Meal' : 'Pause Today’s Bowl'}
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row gap-5 items-center">
                <div className="w-full sm:w-44 h-36 rounded-xl overflow-hidden shrink-0 border border-stone-200">
                  <img
                    src="/src/assets/images/bati_chalan_signature_bowl_1793028904893.jpg"
                    alt="Hot bowl of egg fried rice"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {user.todayMeal.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-stone-500">
                    <span className="bg-stone-100 px-2.5 py-1 rounded-md font-medium text-stone-700">
                      680 kcal
                    </span>
                    <span className="bg-stone-100 px-2.5 py-1 rounded-md font-medium text-stone-700">
                      28g Protein
                    </span>
                    <span className="bg-stone-100 px-2.5 py-1 rounded-md font-medium text-stone-700">
                      Mustard oil aroma
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Batch Tracker */}
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-700">Batch Progress</span>
                  <span className="text-emerald-700 font-medium">On Track for 1:30 PM</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-950 font-semibold border border-emerald-200">
                    1. Cooking & Packaged
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-950 font-semibold border border-emerald-200">
                    2. 4:1 Batch Assembled
                  </div>
                  <div className="p-2 rounded-lg bg-stone-200/70 text-stone-600 font-medium">
                    3. Campus Gate Handoff
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">
                  Kitchen Note / Spice Tuning
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPreference('standard')}
                    className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all ${
                      selectedPreference === 'standard'
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    Regular Spice
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPreference('extra_rice')}
                    className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all ${
                      selectedPreference === 'extra_rice'
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    More Scallions / Extra Rice
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPreference('less_spice')}
                    className={`py-2 px-3 text-xs rounded-xl font-medium border text-center transition-all ${
                      selectedPreference === 'less_spice'
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    Mild / Less Chili
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Weekly Schedule Planner */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200/90 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-700" />
                This Week's Scheduled Bowls
              </h3>
              <span className="text-xs text-stone-400">Automatic</span>
            </div>

            <div className="space-y-3">
              {[
                { day: 'Monday', meal: 'Golden Egg Fried Rice & Chicken', status: 'Today (Locked)', badge: 'bg-emerald-50 text-emerald-800' },
                { day: 'Tuesday', meal: 'Khichuri, Dim Bhuna & Begun Bhaja', status: 'Confirmed', badge: 'bg-stone-100 text-stone-700' },
                { day: 'Wednesday', meal: 'Rui Fish Shorshe & Fragrant Basmati', status: 'Confirmed', badge: 'bg-stone-100 text-stone-700' },
                { day: 'Thursday', meal: 'Special Morog Polao & Boiled Egg', status: 'Confirmed', badge: 'bg-stone-100 text-stone-700' },
                { day: 'Friday', meal: 'Tarka Dal, Aloo Bhorta & Katla Fry', status: 'Confirmed', badge: 'bg-stone-100 text-stone-700' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl border border-stone-100 hover:border-stone-200 transition-colors text-xs"
                >
                  <div>
                    <div className="font-semibold text-stone-800">{item.day}</div>
                    <div className="text-stone-500 text-[11px] mt-0.5">{item.meal}</div>
                  </div>
                  <span className={`text-[11px] font-medium px-2 py-1 rounded-md ${item.badge}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-100">
              <p className="text-[11px] text-stone-400 leading-normal">
                Want to skip next week during university exam week or vacation? Pausing automatically keeps credit safe in your wallet with no expiration.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Top Up Modal */}
      {showTopUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <h3 className="text-lg font-bold text-emerald-950 font-serif-brand">
              Top Up Prepaid Meal Credit
            </h3>
            <p className="text-xs text-stone-500">
              Prepaid credits deduct ৳140 only when a lunch or dinner bowl is delivered.
            </p>

            {topUpSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Wallet topped up successfully!
              </div>
            ) : (
              <form onSubmit={handleTopUpSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                    Select Amount (BDT)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['1400', '2800', '3500'].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setTopUpAmount(amt)}
                        className={`py-2 text-xs font-semibold rounded-xl border ${
                          topUpAmount === amt
                            ? 'bg-emerald-900 text-white border-emerald-900'
                            : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                        }`}
                      >
                        ৳{parseInt(amt, 10).toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTopUpModal(false)}
                    className="px-4 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-950 rounded-xl"
                  >
                    Confirm Top Up
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
