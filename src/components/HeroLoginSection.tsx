import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles, Check, ArrowRight, ShieldCheck, Clock, Heart } from 'lucide-react';
import { UserProfile } from '../types';

interface HeroLoginSectionProps {
  onLoginSuccess: (profile: UserProfile) => void;
  onOpenForgotPassword: () => void;
  initialMode?: 'signin' | 'register';
}

export const HeroLoginSection: React.FC<HeroLoginSectionProps> = ({
  onLoginSuccess,
  onOpenForgotPassword,
  initialMode = 'signin',
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [campus, setCampus] = useState('Khulna University (KU Pilot)');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [mascotInteracted, setMascotInteracted] = useState(false);

  // Quick fill with user's demo profile from context
  const handleDemoFill = () => {
    setEmail('shihabeliasapon@gmail.com');
    setPassword('student2026!');
    setName('Md Shihab Elias');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid student email address.');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    // Simulate authentic authentication
    setTimeout(() => {
      setIsLoading(false);
      const studentName = name.trim() || (email.split('@')[0].replace(/[._]/g, ' ') || 'Shihab Elias');
      
      const profile: UserProfile = {
        email,
        name: studentName.charAt(0).toUpperCase() + studentName.slice(1),
        campus: campus,
        hallOrHostel: 'Khan Jahan Ali Hall / East Mess Hub',
        walletBalance: 3500,
        activeMealPlan: 'Prepaid Lunch Pass (26 Days)',
        todayMeal: {
          name: 'Golden Egg Fried Rice & Roasted Cumin Chicken Bowl',
          description: 'Piping hot fragrant rice with crisp shallots, spring onions, farm eggs & slow-cooked tender chicken.',
          cook: "Rahima Begum (Verified KU Cook #04)",
          deliveryTime: '1:30 PM Batch Delivery',
          hubLocation: 'KU Main Campus Gate Hub',
          status: 'preparing',
        },
      };

      onLoginSuccess(profile);
    }, 700);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        email: 'shihabeliasapon@gmail.com',
        name: 'Md Shihab Elias',
        campus: 'Khulna University (KU Pilot)',
        hallOrHostel: 'Bangabandhu Hall / Room 304',
        walletBalance: 3500,
        activeMealPlan: 'Prepaid Lunch Pass (26 Days)',
        todayMeal: {
          name: 'Golden Egg Fried Rice & Roasted Cumin Chicken Bowl',
          description: 'Piping hot fragrant rice with crisp shallots, spring onions, farm eggs & slow-cooked tender chicken.',
          cook: "Rahima Begum (Verified KU Cook #04)",
          deliveryTime: '1:30 PM Batch Delivery',
          hubLocation: 'KU Main Campus Gate Hub',
          status: 'preparing',
        },
      });
    }, 600);
  };

  return (
    <section id="hero" className="relative pt-8 pb-20 lg:pt-14 lg:pb-28 overflow-hidden">
      {/* Subtle organic decorative background gradients */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none opacity-40 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-100/70 rounded-full blur-3xl" />
        <div className="absolute top-28 right-1/4 w-96 h-96 bg-orange-100/60 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Brand Story & Value Proposition */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7 text-center lg:text-left">
            
            {/* Editorial kicker without pill box */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold tracking-wider text-emerald-800 uppercase">
              <span>বাটি ভরা আহ্লাদ</span>
              <span aria-hidden="true">·</span>
              <span>মায়ের হাতের স্বাদ</span>
              <span aria-hidden="true">·</span>
              <span className="text-orange-600">Soulful Bowls</span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-emerald-950 font-serif-brand leading-[1.12] text-balance">
              Home food exists. <br />
              <span className="text-orange-600 italic">Now on schedule</span> for campus.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Wholesome home-cooked meals on a prepaid schedule for the <strong className="font-semibold text-emerald-950">1,200+ students</strong> living away from home. No daily ordering hassle, no greasy mess food, just warm comfort delivered right on time.
            </p>

            {/* Pitch deck proof points */}
            <div className="pt-2 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="p-3.5 rounded-2xl bg-white/80 border border-stone-200/80 shadow-xs">
                <div className="text-xl sm:text-2xl font-bold text-emerald-950 tabular-nums">1,200+</div>
                <div className="text-xs text-stone-500 font-medium mt-0.5">Waitlist Students</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/80 border border-stone-200/80 shadow-xs">
                <div className="text-xl sm:text-2xl font-bold text-emerald-950 tabular-nums">45+</div>
                <div className="text-xs text-stone-500 font-medium mt-0.5">Verified Cooks</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/80 border border-stone-200/80 shadow-xs">
                <div className="text-xl sm:text-2xl font-bold text-orange-600 tabular-nums">৳140</div>
                <div className="text-xs text-stone-500 font-medium mt-0.5">Avg. Meal Credit</div>
              </div>
            </div>

            {/* Trust highlights */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-stone-600 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Double-blind kitchen hygiene checklist
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-700" />
                1:30 PM & 8:30 PM batch precision
              </span>
            </div>

            {/* Quick Demo Assist Link */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleDemoFill}
                className="inline-flex items-center gap-2 text-xs text-stone-500 hover:text-emerald-900 bg-emerald-50/60 hover:bg-emerald-100/60 border border-emerald-200/60 px-3.5 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>Need test credentials? Click to auto-fill Founder / Student account</span>
              </button>
            </div>
          </div>

          {/* Center / Right Column: The Eye-Catching Minimal Login Card with Catchy Foodie Animal Mascot */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_25px_60px_-15px_rgba(15,56,42,0.12)] border border-stone-200/90 p-6 sm:p-8 relative transition-all">
              
              {/* Card top banner badge */}
              <div className="flex items-center justify-between pb-4 mb-2 border-b border-stone-100">
                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setAuthMode('signin')}
                    className={`px-3.5 py-1.5 rounded-lg transition-all ${
                      authMode === 'signin'
                        ? 'bg-white text-emerald-950 shadow-xs'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    Student Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`px-3.5 py-1.5 rounded-lg transition-all ${
                      authMode === 'register'
                        ? 'bg-white text-emerald-950 shadow-xs'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    Join Waitlist
                  </button>
                </div>

                <span className="text-[11px] font-medium text-stone-400">
                  KU Hub #01
                </span>
              </div>

              {/* 
                THE CATCHY MASCOT:
                "in the center above the email input field, include a catchy mascot of a foodie animal 
                handing the person a bowl of fried rice, hot and looking delicious"
              */}
              <div className="flex flex-col items-center pt-1 pb-3 text-center">
                
                {/* Interactive Mascot container */}
                <div
                  onClick={() => setMascotInteracted(!mascotInteracted)}
                  className="relative group cursor-pointer"
                  title="Click the mascot for warm student love!"
                >
                  {/* Subtle warm glow around mascot */}
                  <div className="absolute inset-0 bg-gradient-to-b from-orange-200/40 via-amber-100/30 to-emerald-100/30 rounded-full blur-xl transform group-hover:scale-110 transition-transform" />
                  
                  {/* Mascot image */}
                  <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shadow-md border-2 border-orange-200/70 bg-[#faefe3] transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/src/assets/images/mascot_foodie_animal_fried_rice_1793028907856.jpg"
                      alt="Foodie red panda mascot in chef hat holding a steaming hot bowl of golden egg fried rice"
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />

                    {/* Subtle hot steam effect indicator */}
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md text-[10px] font-bold text-orange-600 shadow-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
                      Piping Hot!
                    </div>
                  </div>
                </div>

                {/* Catchy friendly greeting right above the email input field */}
                <div className="mt-3.5 space-y-1">
                  <h2 className="text-lg sm:text-xl font-bold text-emerald-950 flex items-center justify-center gap-1.5">
                    <span>{authMode === 'signin' ? 'Your hot bowl awaits!' : 'Claim your daily bowl'}</span>
                    <Heart className="w-4 h-4 text-orange-500 fill-orange-500 inline" />
                  </h2>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    {authMode === 'signin'
                      ? 'Sign in to review today’s 1:30 PM Khulna batch or top up credit.'
                      : 'Join 1,200+ students getting home-cooked meals delivered daily.'}
                  </p>
                </div>
              </div>

              {/* Error Message if any */}
              {errorMsg && (
                <div className="mb-4 p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {errorMsg}
                </div>
              )}

              {/* Standard Login Form Setup */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* If Register mode, show Name & Campus selection */}
                {authMode === 'register' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Shihab Elias"
                        className="w-full px-3.5 py-2.5 text-sm bg-stone-50/70 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 transition-all text-stone-900 placeholder:text-stone-400"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                        Campus or Hall Hub
                      </label>
                      <select
                        value={campus}
                        onChange={(e) => setCampus(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-stone-50/70 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 transition-all text-stone-900"
                      >
                        <option value="Khulna University (KU Pilot)">Khulna University (KU Pilot - Active)</option>
                        <option value="Dhaka University (Curzon / Nilkhet)">Dhaka University (Opening Next)</option>
                        <option value="BUET / Central Mess Zone">BUET / Central Mess Zone</option>
                        <option value="Chittagong University (CU)">Chittagong University (CU)</option>
                        <option value="SUET / Sylhet Hub">SUST / Sylhet Hub</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Email Input Field (Directly below the Mascot) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="student-email" className="block text-xs font-semibold text-stone-700">
                      Student Email or Phone
                    </label>
                    <span className="text-[11px] text-stone-400">Campus .edu or Gmail</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="student-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. shihabeliasapon@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-stone-50/70 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 transition-all text-stone-900 placeholder:text-stone-400"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                {/* Password Input Field */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="student-password" className="block text-xs font-semibold text-stone-700">
                      Password
                    </label>
                    {authMode === 'signin' && (
                      <button
                        type="button"
                        onClick={onOpenForgotPassword}
                        className="text-xs text-emerald-800 hover:text-emerald-950 font-medium hover:underline transition-colors"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="student-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 text-sm bg-stone-50/70 border border-stone-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/30 focus:border-emerald-700 transition-all text-stone-900 placeholder:text-stone-400"
                      required
                      autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-600 focus:outline-none"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me Checkbox */}
                <div className="flex items-center justify-between pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-emerald-700 border-stone-300 rounded focus:ring-emerald-700/30 accent-emerald-800"
                    />
                    <span className="text-xs text-stone-600">
                      Keep me signed in on this device
                    </span>
                  </label>
                </div>

                {/* Primary Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-950 active:scale-[0.99] rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-700/40 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Verifying student account...</span>
                    </div>
                  ) : (
                    <>
                      <span>{authMode === 'signin' ? 'Sign In to Meal Portal' : 'Submit Waitlist Application'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Social / SSO Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200/80" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-stone-400 font-medium">Or continue with</span>
                </div>
              </div>

              {/* Single Sign-On Options */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 text-xs font-semibold text-stone-700 hover:text-stone-900 bg-stone-50 hover:bg-stone-100/90 border border-stone-200/90 rounded-xl transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={handleDemoFill}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 text-[11px] font-medium text-emerald-800 hover:text-emerald-950 bg-emerald-50/50 hover:bg-emerald-100/60 rounded-xl transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Auto-fill Demo Credentials (Shihab · Founder / Student)</span>
                </button>
              </div>

              {/* Footer reassurance */}
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Verified student privacy
                </span>
                <span>Prepaid 4:1 Batching</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
