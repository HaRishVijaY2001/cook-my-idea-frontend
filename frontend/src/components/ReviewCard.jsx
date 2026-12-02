import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clipboard,
  Lightbulb,
  Sparkles,
  WandSparkles,
} from "lucide-react";

function Score({ label, value, color }) {
  const score = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <div className="score-item">
      <div className="score-topline">
        <span>{label}</span>
        <strong>{score}<small>/100</small></strong>
      </div>
      <div className="score-track">
        <div
          className={`score-fill ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function BulletList({ items = [] }) {
  if (!items.length) return <p className="muted">Nothing to show yet.</p>;

  return (
    <ul className="feedback-list">
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

export function formatReviewText(idea, review) {
  return [
    "COOKMYIDEA — IDEA REVIEW",
    "",
    `Idea: ${idea}`,
    "",
    `Originality: ${review.originality}/100`,
    `Feasibility: ${review.feasibility}/100`,
    `Potential: ${review.potential}/100`,
    "",
    `Verdict: ${review.verdict}`,
    "",
    "Strengths:",
    ...(review.strengths || []).map((item) => `• ${item}`),
    "",
    "Areas to improve:",
    ...(review.improvements || []).map((item) => `• ${item}`),
    "",
    "Next steps:",
    ...(review.nextSteps || []).map((item, index) => `${index + 1}. ${item}`),
    "",
    "Scores are subjective feedback, not predictions of success.",
  ].join("\n");
}

export default function ReviewCard({
  idea,
  review,
  onImprove,
  isImproving,
  improvedIdea,
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatReviewText(idea, review));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.alert("Copying isn’t available in this browser.");
    }
  }

  return (
    <section className="review-section" aria-label="Idea review">
      <div className="review-heading">
        <div>
          <div className="section-kicker">
            <Sparkles size={16} />
            YOUR IDEA REVIEW
          </div>
          <h2>A fresh perspective.</h2>
        </div>

        <button className="button button-secondary" onClick={handleCopy}>
          {copied ? <Check size={16} /> : <Clipboard size={16} />}
          {copied ? "Copied" : "Copy review"}
        </button>
      </div>

      <div className="review-grid">
        <div className="card score-card">
          <h3>Your idea at a glance</h3>
          <Score label="Originality" value={review.originality} color="coral" />
          <Score label="Feasibility" value={review.feasibility} color="blue" />
          <Score label="Potential" value={review.potential} color="green" />
          <p className="score-disclaimer">
            Scores are subjective feedback—not a prediction of success.
          </p>
        </div>

        <div className="card verdict-card">
          <div className="verdict-icon"><Sparkles size={20} /></div>
          <div className="section-kicker">THE SHORT VERSION</div>
          <p>{review.verdict || "Your idea has room to grow. Let’s make the next step clear."}</p>
        </div>
      </div>

      <div className="review-grid detail-grid">
        <div className="card detail-card">
          <h3><span className="detail-dot dot-green" />What’s promising</h3>
          <BulletList items={review.strengths} />
        </div>

        <div className="card detail-card">
          <h3><span className="detail-dot dot-coral" />What to sharpen</h3>
          <BulletList items={review.improvements} />
        </div>
      </div>

      <div className="card next-steps-card">
        <div className="next-steps-title">
          <div>
            <div className="section-kicker"><ArrowRight size={15} /> MAKE IT REAL</div>
            <h3>Three practical next steps</h3>
          </div>
        </div>

        <ol className="next-steps-list">
          {(review.nextSteps || []).map((step, index) => (
            <li key={`${step}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="improve-area">
          {improvedIdea && (
            <div className="improved-idea">
              <strong><WandSparkles size={16} /> A clearer version of your idea</strong>
              <p>{improvedIdea}</p>
            </div>
          )}

          <button
            className="button button-highlight"
            onClick={onImprove}
            disabled={isImproving}
          >
            <WandSparkles size={17} />
            {isImproving ? "Finding the focus…" : "Help me improve this idea"}
          </button>
        </div>
      </div>
    </section>
  );
}