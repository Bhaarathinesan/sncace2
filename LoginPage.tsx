'use client';

import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Sun, 
  Moon, 
  Check 
} from 'lucide-react';

type Theme = 'dark' | 'light';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Login submitted:', { email, password: '********', rememberMe });
    setIsSubmitting(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="h-screen w-full flex flex-col lg:flex-row overflow-hidden font-['Plus_Jakarta_Sans',_sans-serif]">
      
      {/* LEFT SHOWCASE COLUMN - Hidden on Mobile */}
      <div className="hidden lg:flex w-full lg:w-[46%] lg:shrink-0 relative overflow-hidden bg-gradient-to-br from-[#082329] to-[#051316]">
        
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />
        
        {/* Content Container */}
        <div className="relative z-10 p-6 lg:p-8 xl:p-10 flex-col h-full justify-between">
          
          {/* Wireframe Brand Elements - Compact */}
          <div className="flex items-center space-x-3">
            {/* Square Icon Container with Pulsing Green Square */}
            <div className="w-10 h-10 rounded-xl border-2 border-dashed border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center">
              <div className="w-4 h-4 rounded-lg bg-[#10b981] animate-pulse" />
            </div>
            
            {/* Pill Container with Horizontal Bar */}
            <div className="w-40 h-6 rounded-full border-2 border-dashed border-white/20 bg-white/5 backdrop-blur-md flex items-center px-3">
              <div className="w-24 h-1.5 bg-white/20 rounded-full" />
            </div>
          </div>
          
          {/* Middle Content */}
          <div className="flex flex-col justify-center my-auto space-y-4">
            
            {/* First Chart - Candlestick Chart */}
            <div className="bg-white/[0.05] backdrop-blur-xl border border-white/10 p-3 lg:p-4 rounded-2xl shadow-xl max-w-md mx-auto lg:mx-0">
              
              {/* Inner Financial Board */}
              <div className="bg-[#0b1f24]/95 border border-white/5 rounded-xl p-3 lg:p-4 relative overflow-hidden">
                
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#06b6d4]/10 rounded-full blur-3xl" />
                
                {/* Chart Container - Smaller */}
                <div className="relative h-24 lg:h-28">
                  <svg 
                    viewBox="0 0 500 240" 
                    className="w-full h-full drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <defs>
                      {/* Glow filter for trendline */}
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Bottom Base Line */}
                    <line 
                      x1="40" 
                      y1="220" 
                      x2="460" 
                      y2="220" 
                      stroke="#475569" 
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    
                    {/* Candlestick Bar 1 */}
                    <g>
                      {/* Wick */}
                      <line 
                        x1="80" 
                        y1="150" 
                        x2="80" 
                        y2="100" 
                        stroke="#94a3b8" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Body */}
                      <rect 
                        x="65" 
                        y="130" 
                        width="30" 
                        height="70" 
                        fill="#10b981" 
                        rx="6"
                      />
                    </g>
                    
                    {/* Candlestick Bar 2 */}
                    <g>
                      {/* Wick */}
                      <line 
                        x1="160" 
                        y1="110" 
                        x2="160" 
                        y2="50" 
                        stroke="#94a3b8" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Body */}
                      <rect 
                        x="145" 
                        y="90" 
                        width="30" 
                        height="110" 
                        fill="#10b981" 
                        rx="6"
                      />
                    </g>
                    
                    {/* Candlestick Bar 3 */}
                    <g>
                      {/* Wick */}
                      <line 
                        x1="240" 
                        y1="140" 
                        x2="240" 
                        y2="75" 
                        stroke="#94a3b8" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Body */}
                      <rect 
                        x="225" 
                        y="120" 
                        width="30" 
                        height="80" 
                        fill="#10b981" 
                        rx="6"
                      />
                    </g>
                    
                    {/* Candlestick Bar 4 */}
                    <g>
                      {/* Wick */}
                      <line 
                        x1="320" 
                        y1="95" 
                        x2="320" 
                        y2="40" 
                        stroke="#94a3b8" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Body */}
                      <rect 
                        x="305" 
                        y="75" 
                        width="30" 
                        height="125" 
                        fill="#10b981" 
                        rx="6"
                      />
                    </g>
                    
                    {/* Candlestick Bar 5 */}
                    <g>
                      {/* Wick */}
                      <line 
                        x1="400" 
                        y1="70" 
                        x2="400" 
                        y2="25" 
                        stroke="#94a3b8" 
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      {/* Body */}
                      <rect 
                        x="385" 
                        y="50" 
                        width="30" 
                        height="150" 
                        fill="#10b981" 
                        rx="6"
                      />
                    </g>
                    
                    {/* Cyan Trendline with Glow */}
                    <path 
                      d="M 80 160 L 160 115 L 240 130 L 320 80 L 400 45" 
                      fill="none" 
                      stroke="#06b6d4" 
                      strokeWidth="5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      filter="url(#glow)"
                    />
                    
                    {/* White Indicator Dot at Final Peak */}
                    <circle 
                      cx="400" 
                      cy="45" 
                      r="8" 
                      fill="white" 
                      stroke="#06b6d4" 
                      strokeWidth="4"
                    />
                    <circle 
                      cx="400" 
                      cy="45" 
                      r="8" 
                      fill="white" 
                      opacity="0.6"
                    >
                      <animate 
                        attributeName="r" 
                        from="8" 
                        to="14" 
                        dur="2s" 
                        repeatCount="indefinite"
                      />
                      <animate 
                        attributeName="opacity" 
                        from="0.6" 
                        to="0" 
                        dur="2s" 
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Second Chart - Area/Line Chart */}
            <div className="bg-white/[0.05] backdrop-blur-xl border border-white/10 p-3 lg:p-4 rounded-2xl shadow-xl max-w-md mx-auto lg:mx-0">
              
              {/* Inner Board */}
              <div className="bg-[#0b1f24]/95 border border-white/5 rounded-xl p-3 lg:p-4 relative overflow-hidden">
                
                {/* Background Glow - Purple */}
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-purple-500/10 rounded-full blur-3xl" />
                
                {/* Chart Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    <span className="text-[10px] text-white/60 font-semibold uppercase tracking-wide">Portfolio Growth</span>
                  </div>
                  <span className="text-xs font-bold text-[#10b981]">+24.5%</span>
                </div>
                
                {/* Area Chart Container */}
                <div className="relative h-20 lg:h-24">
                  <svg 
                    viewBox="0 0 400 120" 
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <defs>
                      {/* Gradient for area fill */}
                      <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.4 }} />
                        <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 0 }} />
                      </linearGradient>
                      
                      {/* Glow for line */}
                      <filter id="lineGlow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Grid Lines */}
                    <line x1="0" y1="30" x2="400" y2="30" stroke="#475569" strokeWidth="0.5" opacity="0.2" strokeDasharray="4 4"/>
                    <line x1="0" y1="60" x2="400" y2="60" stroke="#475569" strokeWidth="0.5" opacity="0.2" strokeDasharray="4 4"/>
                    <line x1="0" y1="90" x2="400" y2="90" stroke="#475569" strokeWidth="0.5" opacity="0.2" strokeDasharray="4 4"/>
                    
                    {/* Area Fill */}
                    <path
                      d="M 0 100 L 0 80 Q 50 75 100 70 T 200 55 T 300 45 T 400 35 L 400 100 Z"
                      fill="url(#areaGradient)"
                    />
                    
                    {/* Line */}
                    <path
                      d="M 0 80 Q 50 75 100 70 T 200 55 T 300 45 T 400 35"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#lineGlow)"
                    />
                    
                    {/* Data Points */}
                    <circle cx="100" cy="70" r="3" fill="white" stroke="#10b981" strokeWidth="2"/>
                    <circle cx="200" cy="55" r="3" fill="white" stroke="#10b981" strokeWidth="2"/>
                    <circle cx="300" cy="45" r="3" fill="white" stroke="#10b981" strokeWidth="2"/>
                    
                    {/* Final Point with Pulse */}
                    <circle cx="400" cy="35" r="4" fill="white" stroke="#10b981" strokeWidth="2">
                      <animate 
                        attributeName="r" 
                        from="4" 
                        to="7" 
                        dur="1.5s" 
                        repeatCount="indefinite"
                      />
                      <animate 
                        attributeName="opacity" 
                        from="1" 
                        to="0" 
                        dur="1.5s" 
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx="400" cy="35" r="4" fill="white" stroke="#10b981" strokeWidth="2"/>
                  </svg>
                </div>
                
                {/* Time Labels */}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[9px] text-white/40 font-medium">Jan</span>
                  <span className="text-[9px] text-white/40 font-medium">Mar</span>
                  <span className="text-[9px] text-white/40 font-medium">May</span>
                  <span className="text-[9px] text-white/40 font-medium">Jul</span>
                  <span className="text-[9px] text-white/40 font-medium">Sep</span>
                </div>
              </div>
            </div>
            
          </div>
          
          {/* Legal Footer - Compact */}
          <div className="pt-4 flex items-center justify-between text-[10px] text-white/40">
            <span>© 2026 Portfolio Inc.</span>
            <div className="flex items-center space-x-3">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
              <span>•</span>
              <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* RIGHT MAIN AUTHENTICATION COLUMN */}
      <div 
        className={`w-full lg:w-[54%] relative flex flex-col items-center justify-center p-4 lg:p-6 transition-colors duration-300 ${
          theme === 'dark' 
            ? 'bg-[#0b1329] text-white' 
            : 'bg-slate-50 text-slate-900'
        }`}
      >
        
        {/* Logo Section - Visible on Mobile */}
        <div className="lg:hidden flex items-center space-x-3 mb-8 mt-4">
          {/* Square Icon Container with Pulsing Green Square */}
          <div className="w-10 h-10 rounded-xl border-2 border-dashed border-emerald-500/30 bg-emerald-500/5 backdrop-blur-md flex items-center justify-center">
            <div className="w-4 h-4 rounded-lg bg-[#10b981] animate-pulse" />
          </div>
          
          {/* Pill Container with Horizontal Bar */}
          <div className={`w-40 h-6 rounded-full border-2 border-dashed flex items-center px-3 backdrop-blur-md ${
            theme === 'dark'
              ? 'border-white/20 bg-white/5'
              : 'border-slate-300/50 bg-slate-100/50'
          }`}>
            <div className={`w-24 h-1.5 rounded-full ${
              theme === 'dark' ? 'bg-white/20' : 'bg-slate-300'
            }`} />
          </div>
        </div>
        
        {/* Single-Tap Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className={`absolute top-3 right-3 lg:top-6 lg:right-6 z-20 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md ${
            theme === 'dark'
              ? 'bg-[#161e33] border-white/10 text-amber-400'
              : 'bg-white border-slate-300 text-slate-700'
          }`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>
        
        {/* Main Centered Login Card - Further Reduced */}
        <div className={`w-full max-w-[400px] p-5 sm:p-7 rounded-3xl border shadow-2xl transition-colors ${
          theme === 'dark' 
            ? 'bg-[#161e33]/90 backdrop-blur-xl border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]' 
            : 'bg-white border-slate-200 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)]'
        }`}>
          
          {/* Header Copy */}
          <div className="mb-5">
            {/* Secure Badge */}
            <div className="text-[#10b981] font-extrabold text-[10px] tracking-widest uppercase mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SECURE ACCESS</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1">
              Welcome Back
            </h2>
            
            <p className={`text-[11px] sm:text-xs mb-5 ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Sign in to access your portfolio dashboard
            </p>
          </div>
          
          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            
            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bhavasowmi@gmail.com"
                  required
                  className={`w-full py-2.5 pl-9 pr-3 rounded-xl text-xs font-medium border outline-none transition-all ${
                    theme === 'dark'
                      ? 'bg-[#232d4a] border-white/10 text-white placeholder-slate-500 focus:bg-[#2a3659] focus:border-[#10b981] focus:ring-2 focus:ring-[#10b981]/20'
                      : 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#10b981] focus:ring-2 focus:ring-[#10b981]/20'
                  }`}
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className={`w-full py-2.5 pl-9 pr-10 rounded-xl text-xs font-medium border outline-none transition-all ${
                    theme === 'dark'
                      ? 'bg-[#232d4a] border-white/10 text-white placeholder-slate-500 focus:bg-[#2a3659] focus:border-[#10b981] focus:ring-2 focus:ring-[#10b981]/20'
                      : 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#10b981] focus:ring-2 focus:ring-[#10b981]/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-[#10b981] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            
            {/* Form Actions */}
            <div className="flex items-center justify-between pt-0.5 mb-4">
              {/* Remember Me - Circular Checkbox */}
              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`w-[16px] h-[16px] rounded-full border flex items-center justify-center transition-all ${
                    rememberMe
                      ? 'bg-[#10b981] border-[#10b981]'
                      : theme === 'dark'
                      ? 'bg-[#232d4a] border-white/10 hover:border-[#10b981]'
                      : 'bg-slate-100 border-slate-300 hover:border-[#10b981]'
                  }`}
                  aria-label="Remember me"
                >
                  {rememberMe && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                </button>
                <label 
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`text-[11px] sm:text-xs font-medium cursor-pointer select-none ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  Remember Me
                </label>
              </div>
              
              {/* Forgot Password Link */}
              <a 
                href="#" 
                className="text-[11px] sm:text-xs font-bold text-[#10b981] hover:underline transition-all"
              >
                Forgot Password?
              </a>
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 bg-[#10b981] hover:bg-[#0da06e] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white font-extrabold py-3 px-5 rounded-xl shadow-lg shadow-[#10b981]/25 flex items-center justify-center space-x-2 group cursor-pointer transition-all text-xs sm:text-sm"
            >
              {isSubmitting ? (
                <>
                  <svg 
                    className="animate-spin h-4 w-4 text-white" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                  >
                    <circle 
                      className="opacity-25" 
                      cx="12" 
                      cy="12" 
                      r="10" 
                      stroke="currentColor" 
                      strokeWidth="4"
                    />
                    <path 
                      className="opacity-75" 
                      fill="currentColor" 
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            
          </form>
          
        </div>
        
      </div>
      
    </div>
  );
}
