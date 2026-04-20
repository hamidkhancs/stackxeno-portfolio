import { useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}