import { useEffect, useState } from "react";
import Animate from "./components/Animate";
import Notification from "./components/Notification";
import Header from "./components/Header";
import StatsGrid from "./components/StatsGrid";
import Input from "./components/Input";
import TodoList from "./components/TodoList";
import ClearButton from "./components/ClearButton";
// import {PlaySound} from "./components/PlaySound";


function App() {
  // Key used to store todos in browser localStorage
  const STORAGE_KEY = "todos";

  // Main application states
  const [todos, setTodos] = useState([]); // Stores all todo items
  const [input, setInput] = useState(""); // Stores input field value
  const [notification, setNotification] = useState(null); // Stores notification data
  const [editingId, setEditingId] = useState(null); // Stores currently editing todo ID
  const [editText, setEditText] = useState(""); // Stores editing text
  const [hasLoaded, setHasLoaded] = useState(false); // Prevents saving before loading

  // Load todos from localStorage when app starts
  useEffect(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);

      // If saved data exists, parse and load it
      if (data) {
        setTodos(JSON.parse(data));
      }
    } catch (error) {
      console.log("Load Error: ", error);
    } finally {
      // Mark loading as complete
      setHasLoaded(true);
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    // Don't save until initial loading is complete
    if (!hasLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.log("save error : ", error);
    }
  }, [todos, hasLoaded]);

  // Display notification message
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });

    // Automatically hide notification after 3 seconds
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Add a new todo
  const handleAddTodo = () => {
    // Prevent adding empty todos
    if (!input.trim()) return;

    // Create new todo object
    const newTodo = {
      id: Date.now(), // Unique ID
      text: input,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    // Add new todo at the beginning
    setTodos([newTodo, ...todos]);

    // Clear input field
    setInput("");

    // Play sound and show success message
    playSound("add");
    showNotification("✨ Task Added successfully!");
  };

  // Toggle completed status of a todo
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id == id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );

    // Find toggled todo
    const todo = todos.find((t) => t.id === id);

    // Show celebration when completing task
    if (!todo.completed) {
      playSound("completed");
      showNotification(" 🎉Great Job! Task Completed!");
    }
  };

  // Handle Enter key in main input field
  const handleKeyPress = (e) => {
    if (e.key == "Enter") {
      handleAddTodo();
    }
  };

  // Handle keyboard events while editing
  const handleEditKeyPress = (e, id) => {
    if (e.key === "Enter") {
      onSaveEdit(id); // Save on Enter
    } else if (e.key === "Escape") {
      cancelEdit(); // Cancel on Escape
    }
  };

  // Start editing a todo
  const startEditing = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  // Save edited todo
  const onSaveEdit = (id) => {
    // Prevent empty text
    if (!editText.trim()) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: editText }
          : todo
      )
    );

    // Reset editing state
    setEditText("");
    setEditingId(null);

    // Show feedback
    playSound("update");
    showNotification("Task Updated Successfully!");
  };

  // Cancel editing mode
  const cancelEdit = () => {
    setEditText("");
    setEditingId(null);
  };

  // Delete a single todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todos) => todos.id !== id));

    playSound("delete");
    showNotification("🗑️ Task Deleted", "info");
  };

  // Remove all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));

    playSound("deleted");
    showNotification("🗑️ Task Deleted", "info");
  };

  // Calculate statistics
  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;

  // Calculate progress percentage
  const progress =
    todos.length > 0
      ? (completedTodos / todos.length) * 100
      : 0;

  return (
    <>
      {/* Main Background Container */}
      <div className="min-h-screen bg-linear-to-br from-indigo-950 via-purple-950 to-pink-950 p-3 sm:p-6 relative overflow-hidden">
        
        {/* Animated Background Effects */}
        <Animate />

        {/* Toast Notification */}
        <Notification
          notification={notification}
          onClose={() => setNotification(null)}
        />

        {/* Main Content Wrapper */}
        <div className="max-w-3xl mx-auto relative z-10">
          
          {/* App Header */}
          <Header
            activeTodos={activeTodos}
            progress={progress}
            totalTodos={todos.length}
          />

          {/* Statistics Cards */}
          <StatsGrid
            activeTodos={activeTodos}
            completedTodos={completedTodos}
            totalTodos={todos.length}
          />

          {/* Input Section */}
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onAdd={handleAddTodo}
            onKeyPress={handleKeyPress}
          />

          {/* Todo List */}
          <TodoList
            todos={todos}
            onDelete={deleteTodo}
            onStartEdit={startEditing}
            onSaveEdit={onSaveEdit}
            onCancelEdit={cancelEdit}
            editingId={editingId}
            editText={editText}
            onEditTextChange={(e) => setEditText(e.target.value)}
            onEditKeyPress={handleEditKeyPress}
            onToggle={toggleTodo}
          />

          {/* Clear Completed Button */}
          <ClearButton
            completedTodos={completedTodos}
            onClick={clearCompleted}
          />
        </div>

        {/* Custom CSS Animations */}
        <style>
          {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px) translateX(0px);
            }
            50% {
              transform: translateY(-20px) translateX(10px);
            }
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          /* Shimmer animation utility class */
          .animate-shimmer {
            animation: shimmer 2s infinite;
          }
          `}
        </style>
      </div>
    </>
  );
}

export default App;