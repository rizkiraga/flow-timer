"use client";

import { Play, Pause, RotateCcw, Coffee, Timer } from "lucide-react";

interface TimerControlsProps {
    isActive: boolean;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
    duration: number;
    onDurationChange: (duration: number) => void;
    isPomodoro: boolean;
    onToggleMode: () => void;
    pomodoroCycle: number;
    pomodoroStatus: 'focus' | 'break';
}

export default function TimerControls({
    isActive,
    onStart,
    onPause,
    onReset,
    duration,
    onDurationChange,
    isPomodoro,
    onToggleMode,
    pomodoroCycle,
    pomodoroStatus,
}: TimerControlsProps) {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value) || 0;
        onDurationChange(val * 60 + seconds);
    };

    const handleSecondsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value) || 0;
        onDurationChange(minutes * 60 + val);
    };

    return (
        <div className="flex flex-col items-center gap-6">
            {/* Mode Toggle */}
            <button
                onClick={onToggleMode}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${isPomodoro
                        ? "bg-warm-brown text-cream"
                        : "bg-white/50 text-warm-brown hover:bg-white/80"
                    }`}
            >
                {isPomodoro ? <Coffee size={16} /> : <Timer size={16} />}
                {isPomodoro ? "Pomodoro Mode" : "Standard Timer"}
            </button>

            {/* Pomodoro Status */}
            {isPomodoro && (
                <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-2">
                    <span className="text-lg font-bold text-warm-brown">
                        {pomodoroStatus === 'focus' ? 'Focus Session' : 'Coffee Break'}
                    </span>
                    <span className="text-sm text-warm-brown/60">
                        Cycle {pomodoroCycle}/4
                    </span>
                </div>
            )}

            <div className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                    <label className="text-sm font-medium text-warm-brown/80 mb-1">Min</label>
                    <input
                        type="number"
                        value={minutes}
                        onChange={handleMinutesChange}
                        disabled={isActive || isPomodoro} // Disable input in Pomodoro mode
                        className="w-20 p-3 text-2xl text-center bg-white/50 rounded-xl border-2 border-warm-brown/20 focus:border-warm-brown focus:outline-none disabled:opacity-50 text-warm-brown font-bold"
                        min="0"
                        max="99"
                    />
                </div>
                <span className="text-2xl font-bold text-warm-brown mt-6">:</span>
                <div className="flex flex-col items-center">
                    <label className="text-sm font-medium text-warm-brown/80 mb-1">Sec</label>
                    <input
                        type="number"
                        value={seconds}
                        onChange={handleSecondsChange}
                        disabled={isActive || isPomodoro} // Disable input in Pomodoro mode
                        className="w-20 p-3 text-2xl text-center bg-white/50 rounded-xl border-2 border-warm-brown/20 focus:border-warm-brown focus:outline-none disabled:opacity-50 text-warm-brown font-bold"
                        min="0"
                        max="59"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 mt-4">
                {!isActive ? (
                    <button
                        onClick={onStart}
                        className="flex items-center gap-2 px-8 py-3 bg-warm-brown text-cream rounded-full font-bold text-lg hover:bg-warm-brown/90 transition-transform active:scale-95 shadow-lg"
                    >
                        <Play size={24} fill="currentColor" />
                        Start
                    </button>
                ) : (
                    <button
                        onClick={onPause}
                        className="flex items-center gap-2 px-8 py-3 bg-sand-dark text-white rounded-full font-bold text-lg hover:bg-sand-dark/90 transition-transform active:scale-95 shadow-lg"
                    >
                        <Pause size={24} fill="currentColor" />
                        Pause
                    </button>
                )}

                <button
                    onClick={onReset}
                    className="p-3 bg-white/50 text-warm-brown rounded-full hover:bg-white/80 transition-transform active:scale-95 border-2 border-warm-brown/10"
                    aria-label="Reset"
                >
                    <RotateCcw size={24} />
                </button>
            </div>
        </div>
    );
}
