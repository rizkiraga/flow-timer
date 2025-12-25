"use client";

interface TimerDisplayProps {
    timeLeft: number; // in seconds
}

export default function TimerDisplay({ timeLeft }: TimerDisplayProps) {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;

    return (
        <div className="text-8xl font-bold text-warm-brown tracking-tighter my-8 font-mono">
            {formattedTime}
        </div>
    );
}
