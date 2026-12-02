import { ArrowUpRight, Lightbulb } from "lucide-react";

const MAX_LENGTH = 2000;

export default function IdeaForm({
  idea,
  setIdea,
  onSubmit,
  isLoading,
  followUpQuestions = [],
  answers,
  setAnswers,
}) {
  const hasQuestions = followUpQuestions.length > 0;

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="idea-form card" onSubmit={handleSubmit}>
      <div className="section-kicker">
        <Lightbulb size={16} />
        YOUR IDEA, YOUR NEXT STEP
      </div>

      <label className="form-label" htmlFor="idea">
        What are you thinking about building?
      </label>

      <p className="form-hint">
        Big, small, wonderfully weird—we’re here to help you shape it.
      </p>

      <textarea
        id="idea"
        className="idea-textarea"
        value={idea}
        maxLength={MAX_LENGTH}
        onChange={(event) => setIdea(event.target.value)}
        placeholder="For example: A neighborhood app that helps people share tools they only use once in a while..."
        rows={6}
        required
      />

      <div className="textarea-footer">
        <span>One sentence is plenty to get started.</span>
        <span>{idea.length}/{MAX_LENGTH}</span>
      </div>

      {hasQuestions && (
        <div className="follow-up">
          <div className="follow-up-heading">A couple of quick questions</div>

          {followUpQuestions.map((question, index) => (
            <label className="follow-up-field" key={`${question}-${index}`}>
              <span>{question}</span>
              <input
                value={answers[index] || ""}
                onChange={(event) => {
                  const nextAnswers = [...answers];
                  nextAnswers[index] = event.target.value;
                  setAnswers(nextAnswers);
                }}
                placeholder="Your answer..."
              />
            </label>
          ))}
        </div>
      )}

      <div className="form-bottom">
        <span className="privacy-note">Your reviews stay in this browser.</span>

        <button
          className="button button-primary"
          type="submit"
          disabled={isLoading || !idea.trim()}
        >
          {hasQuestions ? "Review my idea" : "Get thoughtful feedback"}
          <ArrowUpRight size={17} />
        </button>
      </div>
    </form>
  );
}