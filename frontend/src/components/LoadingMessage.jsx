import { useEffect, useState } from "react";

const MESSAGES = [
  "Reading your idea…",
  "Checking what’s promising…",
  "Putting the feedback together…",
];

export default function LoadingMessage() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex((current) => (current + 1) % MESSAGES.length);
    }, 1800);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loading-card card" role="status" aria-live="polite">
      <span className="loading-orbit">
        <span />
      </span>
      <p>{MESSAGES[messageIndex]}</p>
      <span className="loading-subtext">Good feedback takes a little thought.</span>
    </div>
  );
}