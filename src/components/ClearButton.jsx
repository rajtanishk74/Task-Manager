import React from 'react'

// Component that displays a button to remove all completed tasks
const ClearButton = ({ completedTodos, onClick }) => {
  
  // If there are no completed tasks, don't render the button
  if (completedTodos === 0) return null;

  return (
    <>
      {/* Button to clear all completed todos */}
      <button
        onClick={onClick} // Calls the clearCompleted function
        className='mt-4 w-full py-3 backdrop-blur-2xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white trasnsition-all duration-300 rounded-lg font-semibold border-white/10 hover:scale-[1.02] active:scale-90 text-sm'
      >
        {/* Display number of completed tasks */}
        Clear {completedTodos} completed tasks
      </button>
    </>
  );
};

export default ClearButton;