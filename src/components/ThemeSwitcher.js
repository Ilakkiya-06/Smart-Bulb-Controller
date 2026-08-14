import React from "react";

function ThemeSwitcher({ theme, setTheme }) {
  return (
    <button
      onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }
    >
      {theme === "light"
        ? "Dark Theme"
        : "Light Theme"}
    </button>
  );
}

export default ThemeSwitcher;