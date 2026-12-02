import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Bright Idea home">
        <span className="brand-icon">
          <Sparkles size={20} />
        </span>
        <span>Cook My Idea</span>
      </a>

      <span className="topbar-note">A little clarity for your big ideas</span>
    </header>
  );
}