"use client";

import { Input } from "@/components/ui/input";
import { RainbowButton } from "@/components/ui/rainbow-button";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";
import { useState } from "react";

export default function NumberGame() {
  const [number, setNumber] = useState<number | null>(null);

  const magicNumber: number = 67;

  const handleClick = () => {
    if (number !== magicNumber) return;

    const end = Date.now() + 3 * 1000; // 3 seconds
    const colors = ["#FF69B4", "#00F0FF", "#FFFF33", "#39FF14"];
    const frame = () => {
      if (Date.now() > end) return;
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.75 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.75 },
        colors: colors,
      });
      requestAnimationFrame(frame);
    };
    frame();
  };

  return (
    <>
      <Input
        placeholder="Guess a number"
        className="text-white text-lg p-4 text-center"
        onChange={(e) => setNumber(Number(e.target.value))}
        value={number ?? ""}
      />
      <RainbowButton size="lg" onClick={handleClick}>
        <Send />
        Send
      </RainbowButton>
    </>
  );
}
