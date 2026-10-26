import React, { useState } from 'react';
import { Sparkles, Utensils, Heart, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'fried-rice-special',
    day: 'Monday Feature',
    name: 'Steaming Egg Fried Rice & Roasted Chicken Bowl',
    bengaliName: 'ডিম ফ্রাইড রাইস ও ভুনা চিকেন বাটি',
    description: 'Fragrant golden rice tossed with farm eggs, garden peas, scallions, and tender chicken chunks in comforting mild home spices.',
    price: 140,
    calories: 680,
    protein: '28g',
    cookName: 'Rahima Begum (KU Hub #04)',
    tag: 'Student Favorite',
    image: '/src/assets/images/bati_chalan_signature_bowl_1793028904893.jpg',
  },
  {
    id: 'khichuri-dim',
    day: 'Tuesday',
    name: 'Bhuna Khichuri with Spiced Boiled Egg & Begun Bhaja',
    bengaliName: 'ভুনা খিচুড়ি, ডিম ভুনা ও বেগুন ভাজা',
    description: 'Slow-simmered chinigura rice and roasted moong dal with mustard-tempered boiled egg, fried eggplant, and green chili aroma.',
    price: 130,
    calories: 620,
    protein: '22g',
    cookName: 'Salma Khatun (KU Hub #02)',
    tag: 'Rainy Day Comfort',
  },
  {
    id: 'shorshe-fish',
    day: 'Wednesday',
    name: 'Fresh River Rui in Mustard Gravy with Steamed Rice',
    bengaliName: 'সর্ষে রুই মাছের বাটি ও ধোঁয়া ওঠা ভাত',
    description: 'Fresh local river Rui fish gently simmered in mild yellow mustard paste, kalojire tempering, and slit green chillies.',
    price: 150,
    calories: 590,
    protein: '31g',
    cookName: 'Anwara Begum (KU Hub #07)',
    tag: 'Traditional Feast',
  },
  {
    id: 'morog-polao',
    day: 'Thursday',
    name: 'Old-Style Morog Polao with Caramelized Onion Beresta',
    bengaliName: 'ঐতিহ্যবাহী মোরগ পোলাও ও বোরহানি মশলা',
    description: 'Aromatic short-grain rice cooked in chicken broth and mild mace-nutmeg spices, served with a succulent quarter chicken leg.',
    price: 160,
    calories: 740,
    protein: '34g',
    cookName: 'Fatema Zaman (KU Hub #01)',
    tag: 'Thursday Special',
  },
];

interface DailyMenuProps {
  onSelectMeal: (meal: MenuItem) => void;
}

export const DailyMenu: React.FC<DailyMenuProps> = ({ onSelectMeal }) => {
  const [selectedItem, setSelectedItem] = useState<MenuItem>(MENU_ITEMS[0]);

  return (
    <section id="daily-menu" className="py-20 lg:py-24 bg-white border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              02. The Taste of Home
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-950 font-serif-brand">
              Soulful bowls, cooked in real home kitchens
            </h2>
            <p className="text-sm text-stone-600">
              Never industrial commissary cooking. Cooked in small 10-portion batches by verified neighborhood home cooks under stringent hygiene protocols.
            </p>
          </div>

          <div className="text-xs text-stone-500 font-medium">
            <span className="text-emerald-900 font-bold">100% Guaranteed</span>: No artificial tasting salt, fresh daily ingredients.
          </div>
        </div>

        {/* Featured Signature Dish Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#fdfbf7] rounded-3xl border border-stone-200/90 p-6 sm:p-10 mb-12 shadow-xs">
          
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-stone-200 shadow-md">
              <img
                src={selectedItem.image || '/src/assets/images/bati_chalan_signature_bowl_1793028904893.jpg'}
                alt={selectedItem.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-emerald-950/90 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-sm">
                {selectedItem.day}
              </div>
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs text-emerald-950 px-3.5 py-1.5 rounded-xl text-sm font-bold shadow-sm tabular-nums">
                ৳{selectedItem.price} / bowl
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-xs text-orange-600 font-semibold mb-1">
                {selectedItem.tag}
              </div>
              <h3 className="text-2xl font-bold text-emerald-950 font-serif-brand">
                {selectedItem.name}
              </h3>
              <p className="text-sm font-medium text-stone-500 mt-1">
                {selectedItem.bengaliName}
              </p>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {selectedItem.description}
            </p>

            <div className="grid grid-cols-3 gap-3 py-3 border-y border-stone-200/70 text-center">
              <div>
                <div className="text-xs text-stone-400">Calories</div>
                <div className="text-base font-bold text-emerald-950 tabular-nums">{selectedItem.calories} kcal</div>
              </div>
              <div>
                <div className="text-xs text-stone-400">Protein</div>
                <div className="text-base font-bold text-emerald-950 tabular-nums">{selectedItem.protein}</div>
              </div>
              <div>
                <div className="text-xs text-stone-400">Cooked By</div>
                <div className="text-xs font-semibold text-emerald-900 truncate mt-1">{selectedItem.cookName.split('(')[0]}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectMeal(selectedItem)}
                className="w-full py-3 px-4 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-950 active:scale-[0.99] rounded-xl shadow-xs transition-all text-center"
              >
                Schedule This Bowl for My Hub
              </button>
            </div>
          </div>

        </div>

        {/* Weekly Menu Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedItem.id === item.id
                  ? 'bg-emerald-50/60 border-emerald-700 shadow-sm'
                  : 'bg-white border-stone-200/80 hover:border-stone-300 hover:bg-stone-50/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                <span className="font-semibold text-emerald-800">{item.day}</span>
                <span className="font-bold text-stone-900 tabular-nums">৳{item.price}</span>
              </div>
              <h4 className="text-sm font-bold text-emerald-950 line-clamp-1 mb-1">
                {item.name}
              </h4>
              <p className="text-xs text-stone-500 line-clamp-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
