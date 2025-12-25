"use client";

import { useState, useEffect } from "react";
import { Palette } from "lucide-react";

export type Theme = 'caramel' | 'macchiato' | 'latte' | 'flat-white';

interface ThemeSelectorProps {
    currentTheme: Theme;
    onThemeChange: (theme: Theme) => void;
}

export default function ThemeSelector({ currentTheme, onThemeChange }: ThemeSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    const themes: { id: Theme; name: string; color: string }[] = [
        { id: 'caramel', name: 'Caramel', color: '#FFD1A9' },
        { id: 'macchiato', name: 'Macchiato', color: '#3E2723' },
        { id: 'latte', name: 'Latte', color: '#E0E0E0' },
        { id: 'flat-white', name: 'Flat White', color: '#F5F5F5' },
    ];

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm text-[var(--color-text-primary)]"
                aria-label="Change Theme"
            >
                <Palette size={24} />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-xl flex flex-col gap-2 min-w-[150px] z-50">
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            onClick={() => {
                                onThemeChange(theme.id);
                                setIsOpen(false);
                            }}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium
                ${currentTheme === theme.id ? 'bg-black/10' : 'hover:bg-black/5'}
              `}
                            style={{ color: 'var(--color-text-primary)' }}
                        >
                            <div
                                className="w-4 h-4 rounded-full border border-black/10"
                                style={{ background: theme.color }}
                            />
                            {theme.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
