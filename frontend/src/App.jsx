import { useState } from "react";
import { Sparkles } from "lucide-react";
import Header from "./components/Header";
import IdeaForm from "./components/IdeaForm";
import LoadingMessage from "./components/LoadingMessage";
import ReviewCard from "./components/ReviewCard";
import HistoryPanel from "./components/HistoryPanel";
import ShareCard from "./components/ShareCard";
import { improveIdea, reviewIdea } from "./utils/api";
import { clearHistory, deleteReview, getHistory, saveReview } from "./utils/storage";

export default function App() {
  const [idea, setIdea] = useState("");
  const [review, setReview] = useState(null);
  const [history, setHistory] = useState(getHistory);
  const [isLoading, setIsLoading] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [error, setError] = useState("");
  const [followUpQuestions, setFollowUpQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [improvedIdea, setImprovedIdea] = useState("");

  async function handleReview() {
    if (!idea.trim()) {
      setError("Add a little more about your idea first.");
      return;
    }

    setError("");
    setIsLoading(true);
    setReview(null);
    setImprovedIdea("");

    try {
      const result = await reviewIdea(idea.trim(), answers);

      // If the backend decides the idea needs clarification, show questions
      // instead of treating the response as a completed review.
      if (result.followUpQuestions?.length) {
        setFollowUpQuestions(result.followUpQuestions.slice(0, 2));
        setAnswers([]);
        return;
      }

      setFollowUpQuestions([]);

      const savedReview = {
        id: crypto.randomUUID(),
        idea: idea.trim(),
        review: result,
        createdAt: new Date().toISOString(),
      };

      setReview(result);
      setHistory(saveReview(savedReview));
    } catch (requestError) {
      setError(requestError.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleImprove() {
    setIsImproving(true);
    setError("");

    try {
      const result = await improveIdea(idea, review);
      setImprovedIdea(result.improvedIdea || "");
    } catch (requestError) {
      setError(requestError.message || "Could not improve the idea.");
    } finally {
      setIsImproving(false);
    }
  }

  function handleOpenHistory(item) {
    setIdea(item.idea);
    setReview(item.review);
    setFollowUpQuestions([]);
    setAnswers([]);
    setImprovedIdea("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDeleteHistory(id) {
    setHistory(deleteReview(id));
  }

  function handleClearHistory() {
    clearHistory();
    setHistory([]);
  }

  return (
    <div className="app-shell">
      <Header />

      <main>
        <section className="hero">
          <div className="hero-pill"><Sparkles size={14} /> YOUR FRIENDLY IDEA SOUNDING BOARD</div>
          <h1>Good ideas grow<br />with <span>a little feedback.</span></h1>
          <p>
            Bring us the early draft, the weird what-if, the idea you can’t stop
            thinking about. We’ll help you find its next step.
          </p>
        </section>

        <div className="content-layout">
          <div className="main-column">
            <IdeaForm
              idea={idea}
              setIdea={setIdea}
              onSubmit={handleReview}
              isLoading={isLoading}
              followUpQuestions={followUpQuestions}
              answers={answers}
              setAnswers={setAnswers}
            />

            {error && <div className="error-message" role="alert">{error}</div>}
            {isLoading && <LoadingMessage />}

            {review && (
              <>
                <ReviewCard
                  idea={idea}
                  review={review}
                  onImprove={handleImprove}
                  isImproving={isImproving}
                  improvedIdea={improvedIdea}
                />
                <div className="share-actions">
                  <ShareCard idea={idea} review={review} />
                </div>
              </>
            )}
          </div>

          <HistoryPanel
            history={history}
            onOpen={handleOpenHistory}
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </div>

        <footer className="page-footer">
          <span>Made for ideas that are still becoming.</span>
          <span>Thoughtful feedback, not a promise of success.</span>
        </footer>
      </main>
    </div>
  );
}