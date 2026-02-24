import { useState, useEffect } from "react";

const themes = [
  "light","dark","cupcake","bumblebee","emerald","corporate",
  "synthwave","retro","cyberpunk","valentine","halloween",
  "garden","forest","aqua","lofi","pastel","fantasy","wireframe",
  "black","luxury","dracula"
];

export default function App() {
  const [theme, setTheme] = useState("cupcake");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4">
      <select
        className="select select-bordered w-60"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
      >
        {themes.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>

      <div className="flex gap-2 mt-4">
        <button className="btn">Default</button>
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
      </div>
    </div>
  );
}