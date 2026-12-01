import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const DarkMode = () => {
  const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") || "light"
  );

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 duration-200 cursor-pointer"
    >
      {theme === "light" ? <FaMoon /> : <FaSun className="text-yellow-400" />}
    </button>
  );
};

export default DarkMode;
