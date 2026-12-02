import { Clock3, RotateCcw, Trash2 } from "lucide-react";

export default function HistoryPanel({ history, onOpen, onDelete, onClear }) {
  return (
    <aside className="history-panel card">
      <div className="history-heading">
        <div>
          <div className="section-kicker"><Clock3 size={15} /> YOUR THINKING SPACE</div>
          <h2>Recent ideas</h2>
        </div>

        {history.length > 0 && (
          <button className="text-button" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="empty-history">
          Your reviewed ideas will appear here. No account needed.
        </p>
      ) : (
        <ul className="history-list">
          {history.map((item) => (
            <li className="history-item" key={item.id}>
              <button className="history-open" onClick={() => onOpen(item)}>
                <span className="history-idea">{item.idea}</span>
                <span className="history-date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </button>

              <div className="history-actions">
                <button
                  className="icon-button"
                  onClick={() => onOpen(item)}
                  aria-label="Reopen this review"
                  title="Reopen review"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  className="icon-button delete-button"
                  onClick={() => onDelete(item.id)}
                  aria-label="Delete this review"
                  title="Delete review"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}