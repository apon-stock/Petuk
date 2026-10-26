import React from 'react';
import { Quote } from 'lucide-react';

const REVIEWS = [
  {
    quote: "During midterm week at KU, I used to skip lunch because mess queues took 45 minutes and the food was swimming in grease. With Bati Chalan, my bowl of steaming fried rice is waiting at the gate at 1:30 PM sharp.",
    author: "Tanvir Ahmed",
    role: "Computer Science, 3rd Year",
    campus: "Khulna University · Khan Jahan Ali Hall",
  },
  {
    quote: "I cook the same clean food for students that I prepare for my own grandchildren. Knowing 10 students depend on my lunch batch gives me immense pride and steady monthly earnings right from home.",
    author: "Rahima Begum",
    role: "Verified Home Cook #04",
    campus: "Gollamari, Khulna",
  },
  {
    quote: "The prepaid credit model is a lifesaver for students on a budget. I top up ৳3,500 at the start of the month, and my meals are completely taken care of with zero cash handling.",
    author: "Nusrat Jahan",
    role: "Biotechnology, 4th Year",
    campus: "Khulna University · Pritilata Hall",
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            04. Student & Cook Voices
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 font-serif-brand">
            The bridge between home kitchens & students living away
          </h2>
          <p className="text-sm sm:text-base text-stone-600">
            Real experiences from campus halls and verified neighborhood cooks in Khulna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#fdfbf7] border border-stone-200/90 shadow-xs flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-orange-400 mb-4 opacity-80" />
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-200/60">
                <div className="font-bold text-emerald-950 text-sm">
                  {rev.author}
                </div>
                <div className="text-xs text-stone-500 mt-0.5">
                  {rev.role}
                </div>
                <div className="text-[11px] text-emerald-800 font-medium mt-1">
                  {rev.campus}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
