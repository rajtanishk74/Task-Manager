import React from "react";

// Background animation component
// Creates glowing blobs and floating particles
const Animate = () => {
  return (
    // Main container that covers the entire screen
    // pointer-events-none ensures it doesn't interfere with user interactions
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      
      {/* Animated Gradient Blobs */}
      {/* Top-right glowing purple blob */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse" />

      {/* Bottom-left glowing pink blob */}
      <div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"
        style={{ animationDelay: "2s" }} // Delays animation for variation
      />

      {/* Center glowing indigo blob */}
      <div
        className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"
        style={{ animationDelay: "4s" }} // Further delayed animation
      />

      {/* Floating Particle Container */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* Generate 20 random floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i} // Unique key for each particle
            className="absolute w-1 h-1 bg-white rounded-full opacity-20"
            style={{
              // Random horizontal position
              left: `${Math.random() * 100}%`,
              
              // Random vertical position
              top: `${Math.random() * 100}%`,
              
              // Random animation duration (5s to 15s)
              animation: `float ${
                5 + Math.random() * 10
              }s ease-in-out infinite`,
              
              // Random animation start delay
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Animate;