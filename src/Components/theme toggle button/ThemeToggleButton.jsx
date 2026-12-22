import { useEffect, useState } from "react";
import styles from "./ThemeToggleButton.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

function getInitialTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggleButton() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [animating, setAnimating] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", theme);
  }, [theme, isDark]);

  const handleToggle = () => {
    setAnimating(true);
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={styles.toggle}
      onClick={handleToggle}
    >
      <span className={`${styles.knob} ${isDark ? styles.knobDark : ""}`}>
        <FontAwesomeIcon
          icon={isDark ? faMoon : faSun}
          className={`${styles.knobIcon} ${animating ? styles.iconAnimate : ""}`}
          onAnimationEnd={() => setAnimating(false)}
        />
      </span>
    </button>
  );
}
