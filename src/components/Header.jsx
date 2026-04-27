import React from "react";
import { TrendingUp, Sparkles } from "lucide-react";

// Header component
// Displays app title, active task count, and progress bar
const Header = ({ progress, activeTodos, totalTodos }) => {
  return (
    <div className="backdrop-blur-2xl bg-white/5 rounded-3xl border border-white/10 p-6 mb-4 shadow-2xl">
      
      {/* Header Top Section */}
      <div className="flex items-center justify-between mb-6">
        
        {/* Left Section - Logo and App Name */}
        <div className="flex items-center gap-4">
          
          {/* Animated Logo */}
          <div className="relative flex shrink-0">
            <div className="w-12 h-12 bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="text-white" size={24} />
            </div>

            {/* Online Status Indicator */}
            <div className="absolute -top-1 -right-1">
              {/* Pulsing outer circle */}
              <div className="absolute w-4 h-4 bg-emerald-400 rounded-full animate-ping"></div>

              {/* Solid inner circle */}
              <div className="relative w-4 h-4 bg-emerald-400 rounded-full"></div>
            </div>
          </div>

          {/* Application Title */}
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Task Flow
            </h1>

            <p className="text-purple-300 text-sm font-medium">
              Productivity Reimagined
            </p>
          </div>
        </div>

        {/* Right Section - Active Task Counter */}
        <div className="flex items-center gap-2 px-4 py-2 bg-linear-to-r from-violet-500/20 to-fuchsia-500/20 rounded-full border border-violet-400/30">
          <TrendingUp
            size={16}
            className="text-emerald-400"
          />

          <span className="text-white font-bold text-sm">
            {activeTodos} Active
          </span>
        </div>
      </div>

      {/* Progress Section */}
      <div>
        
        {/* Progress Labels */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/70 text-xs font-semibold">
            Progress
          </span>

          <span className="text-white font-bold text-sm">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-full h-3 bg-white/10 rounded-full overflow-hidden">
          
          {/* Filled Progress Bar */}
          <div
            className="absolute inset-y-0 left-0 bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 rounded-full transition-all duration-700 ease-out shadow-lg"
            style={{ width: `${progress}%` }}
          />

          {/* Animated Shimmer Overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export default Header;