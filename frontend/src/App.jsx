import Todo from "./components/todo/TodoTemp";
import { useEffect, useState } from "react";
import { ThemeContext } from "./components/todo/context/ThemeContext";
import "./App.css";
function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
    return () => document.body.classList.remove("dark");
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
    <div>
      <Todo />
    </div>
    </ThemeContext.Provider>
  );
}

export default App;
