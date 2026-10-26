import React from 'react';
import { CreditCard, CalendarCheck, Bike, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-24 border-t border-stone-200/80 bg-[#fdfcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            01. Simple 3-Step Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 font-serif-brand tracking-tight">
            Prepaid home meals, on schedule
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            Engineered specifically for university students living away from home. No daily ordering fatigue, no food apps markup.
          </p>
        </div>

        {/* 3 Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Step 1 */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/90 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-100">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold font-serif-brand text-stone-300 tabular-nums">
                  01
                </span>
              </div>
              <h3 className="text-lg font-bold text-emerald-950 mb-2">
                Top up monthly
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Add monthly dining credit via bKash, Nagad, or cards. Balance stays in your prepaid wallet with zero expiration risk.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-stone-100 text-[11px] font-medium text-emerald-800">
              Avg. ৳3,500 monthly spend
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/90 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center border border-orange-100">
                  <CalendarCheck className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold font-serif-brand text-stone-300 tabular-nums">
                  02
                </span>
              </div>
              <h3 className="text-lg font-bold text-emerald-950 mb-2">
                Pick meals in advance
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Curated home-style recipes from verified neighborhood mothers and home cooks. Swap dishes or pause anytime before 10 AM.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-stone-100 text-[11px] font-medium text-orange-700">
              100% verified kitchen audits
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-7 rounded-2xl border border-stone-200/90 shadow-xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center border border-emerald-100">
                  <Bike className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold font-serif-brand text-stone-300 tabular-nums">
                  03
                </span>
              </div>
              <h3 className="text-lg font-bold text-emerald-950 mb-2">
                Delivered on schedule
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Batch delivery right to your hall gate or mess hub. Only ৳140 auto-deducted from your credit as the bowl touches your hands.
              </p>
            </div>
            <div className="pt-5 mt-5 border-t border-stone-100 text-[11px] font-medium text-emerald-800">
              4:1 batching prevents rider surge
            </div>
          </div>

        </div>

        {/* The Magic Moment Callout from pitch deck */}
        <div className="mt-12 bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-4 h-4" />
              The Magic Moment
            </div>
            <div className="text-lg sm:text-xl font-medium font-serif-brand text-white">
              Meals arrive on their own. No cash, no daily reordering friction.
            </div>
          </div>
          <div className="shrink-0 text-center sm:text-right text-xs text-stone-300 border-t sm:border-t-0 sm:border-l border-emerald-850 pt-3 sm:pt-0 sm:pl-6">
            <span className="block font-semibold text-white">Khulna University Hub #01</span>
            <span>1:30 PM Lunch · 8:30 PM Dinner</span>
          </div>
        </div>

      </div>
    </section>
  );
};
