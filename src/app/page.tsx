"use client";

import { useState, useEffect, useRef } from "react";
import CoffeeDripAnimation from "@/components/CoffeeDripAnimation";
import TimerDisplay from "@/components/TimerDisplay";
import TimerControls from "@/components/TimerControls";
import ThemeSelector, { Theme } from "@/components/ThemeSelector";

export default function Home() {
  // Standard Mode State
  const [duration, setDuration] = useState(25 * 60);

  // Pomodoro Mode State
  const [isPomodoro, setIsPomodoro] = useState(false);
  const [pomodoroCycle, setPomodoroCycle] = useState(1); // 1 to 4
  const [pomodoroStatus, setPomodoroStatus] = useState<'focus' | 'break'>('focus');

  // Theme State
  const [currentTheme, setCurrentTheme] = useState<Theme>('caramel');

  // Shared State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Constants
  const FOCUS_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      timerRef.current = interval;
    } else if (timeLeft === 0 && isActive) {
      // Timer just finished
      setIsActive(false);
      handleTimerCompleteRef.current();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  // We use a ref to hold the latest handleTimerComplete to avoid dependency cycles in useEffect
  const handleTimerCompleteRef = useRef(() => { });

  const handleTimerComplete = () => {
    if (isPomodoro) {
      handlePomodoroComplete();
    } else {
      notify("Coffee is ready!", "Your focus session has brewed perfectly.");
    }
  };

  // Update ref when state changes
  useEffect(() => {
    handleTimerCompleteRef.current = handleTimerComplete;
  });

  const handlePomodoroComplete = () => {
    if (pomodoroStatus === 'focus') {
      if (pomodoroCycle === 4) {
        // Full Brew Completed
        notify("Full Brew Complete!", "You've completed 4 cycles. Enjoy your coffee!");
        resetPomodoro();
      } else {
        // Switch to Break
        notify("Break Time", "Take a 5 minute break.");
        setPomodoroStatus('break');
        setTimeLeft(BREAK_TIME);
      }
    } else {
      // Break ended, switch to next focus
      notify("Back to Grind", "Break is over. Start the next cycle.");
      setPomodoroStatus('focus');
      setPomodoroCycle(prev => prev + 1);
      setTimeLeft(FOCUS_TIME);
    }
  };

  const notify = (title: string, body: string) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, icon: "/coffee-icon.png" });
    } else {
      setTimeout(() => alert(title), 100);
    }
  };

  const resetPomodoro = () => {
    setPomodoroCycle(1);
    setPomodoroStatus('focus');
    setTimeLeft(FOCUS_TIME);
    setIsActive(false);
  };

  const handleStart = () => setIsActive(true);
  const handlePause = () => setIsActive(false);
  const handleReset = () => {
    setIsActive(false);
    if (isPomodoro) {
      resetPomodoro();
    } else {
      setTimeLeft(duration);
    }
  };

  const handleDurationChange = (newDuration: number) => {
    if (!isPomodoro) {
      setDuration(newDuration);
      setTimeLeft(newDuration);
    }
  };

  const toggleMode = () => {
    setIsActive(false);
    setIsPomodoro(!isPomodoro);
    if (!isPomodoro) {
      // Switching TO Pomodoro
      resetPomodoro();
    } else {
      // Switching TO Standard
      setTimeLeft(duration);
    }
  };

  // Calculate Progress
  let progress = 0;
  if (isPomodoro) {
    // Pomodoro Progress Logic
    const baseProgress = (pomodoroCycle - 1) * 0.25;

    if (pomodoroStatus === 'focus') {
      const currentCycleProgress = (1 - timeLeft / FOCUS_TIME) * 0.25;
      progress = baseProgress + currentCycleProgress;
    } else {
      // Break time - cup is filled up to current cycle
      progress = pomodoroCycle * 0.25;
    }
  } else {
    // Standard Mode
    progress = duration > 0 ? 1 - timeLeft / duration : 1;
  }

  // Determine if dripping
  const isDripping = isActive && (!isPomodoro || pomodoroStatus === 'focus');

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center p-8 relative overflow-hidden transition-colors duration-500"
      data-theme={currentTheme}
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[var(--color-coffee)] opacity-5 rounded-full blur-3xl" />
      </div>

      {/* Theme Selector - Top Right */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
      </div>

      <div className="z-10 flex flex-col md:flex-row items-center justify-center gap-12 max-w-4xl w-full">
        {/* Left Side: Timer & Controls */}
        <div className="flex flex-col items-center md:items-start">
          <h1 className="text-5xl font-bold mb-8 tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
            Flow Timer
          </h1>

          <TimerDisplay timeLeft={timeLeft} />

          <div className="mt-8">
            <TimerControls
              isActive={isActive}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
              duration={isPomodoro ? (pomodoroStatus === 'focus' ? FOCUS_TIME : BREAK_TIME) : duration}
              onDurationChange={handleDurationChange}
              isPomodoro={isPomodoro}
              onToggleMode={toggleMode}
              pomodoroCycle={pomodoroCycle}
              pomodoroStatus={pomodoroStatus}
            />
          </div>
        </div>

        {/* Right Side: Coffee Animation */}
        <div className="transform hover:scale-105 transition-transform duration-500">
          <CoffeeDripAnimation progress={progress} isDripping={isDripping} />
        </div>
      </div>

      <footer className="absolute bottom-4 text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
        Brewing productivity, one cup at a time.
      </footer>
    </main>
  );
}
