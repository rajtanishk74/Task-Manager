import React from "react";
import { Plus } from "lucide-react";

// Input component
// Handles adding new tasks
const Input = ({ value, onChange, onAdd, onKeyPress }) => {
  return (
    <div className="backdrop-blur-2xl bg-white/5 rounded-2xl border border-white/10 p-4 mb-4 shadow-2xl hover:bg-white/10 transition-all duration-300">
      
      {/* Input and Button Container */}
      <div className="flex gap-3">
        
        {/* Task Input Field */}
        <input
          type="text"
          value={value} // Current input value
          onChange={onChange} // Updates input state
          onKeyDown={onKeyPress} // Handles Enter key press
          placeholder="What's on your mind?"
          className="flex-1 px-4 py-3 bg-white/10 text-white placeholder-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 font-medium text-sm border border-white/5 backdrop-blur-xl transition-all"
        />

        {/* Add Task Button */}
        <button
          onClick={onAdd} // Adds new todo
          className="px-6 py-3 bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 font-bold text-sm hover:scale-105 active:scale-95"
        >
          {/* Plus Icon */}
          <Plus size={18} />
          
          {/* Button Text */}
          Add
        </button>
      </div>
    </div>
  );
};

export default Input;