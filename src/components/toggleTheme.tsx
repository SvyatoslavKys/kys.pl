"use client";
import { useState } from "react";

export function ToggleTheme() {
    const [theme, setTheme] = useState("light");
    return (
        <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded"
        >
            Toggle Theme
        </button>
    );
}