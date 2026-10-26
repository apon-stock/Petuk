import React, { useState } from 'react';
import { MapPin, Users, CheckCircle2, ShieldCheck, ArrowRight, Building } from 'lucide-react';
import { CampusHub } from '../types';

const CAMPUS_HUBS: CampusHub[] = [
  {
    id: 'ku-pilot',
    name: 'Khulna University (KU Pilot)',
    code: 'HUB-KU-01',
    city: 'Khulna',
    activeStudents: 420,
    waitlistCount: 1240,
    cooksActive: 45,
    status: 'active_pilot',
    batchTimes: ['1:30 PM (Lunch)', '8:30 PM (Dinner)'],
  },
  {
    id: 'du-hub',
    name: 'Dhaka University (Curzon & Nilkhet)',
    code: 'HUB-DU-02',
    city: 'Dhaka',
    activeStudents: 0,
    waitlistCount: 2840,
    cooksActive: 38,
    status: 'launching_soon',
    batchTimes: ['1:15 PM (Lunch)', '8:45 PM (Dinner)'],
  },
  {
    id: 'buet-hub',
    name: 'BUET & Polashi Hub',
    code: 'HUB-BUET-03',
    city: 'Dhaka',
    activeStudents: 0,
    waitlistCount: 1950,
    cooksActive: 28,
    status: 'waitlist_open',
    batchTimes: ['1:30 PM (Lunch)', '9:00 PM (Dinner)'],
  },
  {
    id: 'cu-hub',
    name: 'Chittagong University (CU)',
    code: 'HUB-CU-04',
    city: 'Chattogram',
    activeStudents: 0,
    waitlistCount: 1120,
    cooksActive: 22,
    status: 'waitlist_open',
    batchTimes: ['1:45 PM (Lunch)', '8:30 PM (Dinner)'],
  },
];

interface CampusHubsProps {
  onJoinWaitlist: (hubName: string) => void;
}

export const CampusHubs: React.FC<CampusHubsProps> = ({ onJoinWaitlist }) => {
  const [selectedHub, setSelectedHub] = useState<CampusHub>(CAMPUS_HUBS[0]);

  return (
    <section id="campus-hubs" className="py-20 lg:py-24 bg-[#fcfbf7] border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            03. Campus Batch Network
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 font-serif-brand">
            Batching within 500m of campus gates
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            By grouping 4 deliveries into 1 tight route, home cooks earn dignified income while students get hot, wholesome meals under ৳150.
          </p>
        </div>

        {/* Campus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {CAMPUS_HUBS.map((hub) => (
            <div
              key={hub.id}
              onClick={() => setSelectedHub(hub)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                selectedHub.id === hub.id
                  ? 'bg-white border-emerald-700 shadow-md ring-1 ring-emerald-700/20'
                  : 'bg-white/80 border-stone-200/80 hover:border-stone-300 hover:shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-semibold text-stone-400">
                    {hub.code}
                  </span>
                  {hub.status === 'active_pilot' ? (
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Live Pilot
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-stone-500 bg-stone-100 px-2.5 py-0.5 rounded-full">
                      Waitlist Open
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-emerald-950 mb-1">
                  {hub.name}
                </h3>
                <p className="text-xs text-stone-500 flex items-center gap-1 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  {hub.city}, Bangladesh
                </p>

                <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-100 pt-3">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Waitlist:</span>
                    <span className="font-semibold text-stone-800 tabular-nums">{hub.waitlistCount.toLocaleString()} students</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Verified Cooks:</span>
                    <span className="font-semibold text-stone-800 tabular-nums">{hub.cooksActive} kitchens</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onJoinWaitlist(hub.name);
                  }}
                  className="w-full text-center py-2 px-3 text-xs font-semibold text-emerald-950 bg-stone-100 hover:bg-emerald-100 rounded-xl transition-colors"
                >
                  {hub.status === 'active_pilot' ? 'Sign In for KU Pilot' : 'Join Campus Queue'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pitch Deck Founder & Vision Callout (id="pilot-story") */}
        <div id="pilot-story" className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Our Founder’s Journey · Khulna Pilot
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-emerald-950 font-serif-brand">
                “Overpriced mess food, skipped meals, wasted ingredients. It doesn’t have to be this way.”
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                As university students living away from home, we endured oily dining halls and irregular meal routines. Meanwhile, skilled neighborhood mothers cooked incredible fresh food with empty afternoons. Bati Chalan bridges this disconnect with prepaid certainty and double-blind dignity.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-emerald-900 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                  SE
                </div>
                <div>
                  <div className="text-sm font-bold text-emerald-950">Md Shihab Elias</div>
                  <div className="text-xs text-stone-500">Founder & CEO · Bati Chalan</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#fdfbf7] p-6 rounded-2xl border border-stone-200/80 space-y-3 text-xs">
              <div className="font-bold text-emerald-950 text-sm">
                Pilot Targets at Khulna
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-stone-200">
                  <span className="text-stone-500">Daily Meals Target</span>
                  <span className="font-bold text-emerald-950 tabular-nums">500+ bowls</span>
                </div>
                <div className="flex items-center justify-between pb-1.5 border-b border-stone-200">
                  <span className="text-stone-500">Monthly Retention</span>
                  <span className="font-bold text-emerald-950 tabular-nums">85% target</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-500">Food Waste Reduction</span>
                  <span className="font-bold text-emerald-950 tabular-nums">~30% via AI</span>
                </div>
              </div>
              <div className="pt-2 text-[11px] text-stone-400">
                Sources: Incubator Pilot Panel v2.1 · Validated at KU
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
