import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "How does the prepaid wallet and daily schedule work?",
    answer: "You top up your Bati Chalan student wallet once a month (recommended ৳3,500). Each weekday, your pre-selected lunch or dinner bowl is prepared fresh by a verified local cook and delivered to your campus gate or hall hub. Exactly ৳140 is automatically deducted only when your hot bowl arrives.",
  },
  {
    question: "What if I have an exam, am fasting, or travel home for the weekend?",
    answer: "You can pause or swap any meal with one click inside your student portal before 10:00 AM on delivery day. Any paused meal keeps your credit 100% intact with zero penalties or expiry dates.",
  },
  {
    question: "How do you guarantee kitchen hygiene and food safety?",
    answer: "Every home kitchen undergoes rigorous in-person inspections led by our Food Safety team. Cooks follow strict hygiene checklists (filtered water, sanitized stainless cookware, hairnets, safe food-grade insulated delivery bowls). We also enforce double-blind packaging so privacy and consistent quality standards are always preserved.",
  },
  {
    question: "Why is Bati Chalan significantly cheaper than commercial food apps?",
    answer: "Food delivery apps charge heavy 30-35% restaurant commissions and high single-meal rider fees. Bati Chalan uses a proprietary 4:1 batching model within a 500m radius of campus gates, enabling home cooks to prepare batched meals efficiently while riders deliver multiple orders on a single synchronized trip.",
  },
  {
    question: "Can I choose mild spice or specific dietary preferences?",
    answer: "Yes! When setting your weekly schedule in your student portal, you can specify preferences such as mild spice, no green chilies, extra scallions, or egg/fish preferences. Our cooks tailor each portion individually.",
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#fcfbf7] border-t border-stone-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-14">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            05. Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 font-serif-brand">
            Everything students need to know
          </h2>
          <p className="text-sm text-stone-600 max-w-lg mx-auto">
            Clear answers on meal schedules, wallet refunds, and campus batch delivery.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-200/90 shadow-xs overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus-visible:bg-stone-50"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-emerald-950 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-800' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
