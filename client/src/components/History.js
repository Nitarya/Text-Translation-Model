import React, { useCallback, useEffect, useState } from "react";
import countries from "./data.js";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const langName = (code) => countries[code] || code;

const formatDate = (iso) =>
  new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

const History = ({ refreshKey }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/history`);
      if (!res.ok) throw new Error("Failed to load");
      const data = await res.json();
      setHistory(data.history || []);
    } catch {
      setError("Could not load history. Is MongoDB running?");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory, refreshKey]);

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/api/history/${id}`, { method: "DELETE" });
      setHistory((prev) => prev.filter((item) => item._id !== id));
    } catch {
      setError("Failed to delete entry");
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Delete all translation history?")) return;
    try {
      await fetch(`${API_URL}/api/history`, { method: "DELETE" });
      setHistory([]);
    } catch {
      setError("Failed to clear history");
    }
  };

  return (
    <div className="history-panel">
      <div className="history-header">
        <h2>Translation history</h2>
        {history.length > 0 && (
          <button type="button" className="history-clear-btn" onClick={handleClearAll}>
            Clear all
          </button>
        )}
      </div>

      {loading && <p className="history-message">Loading history...</p>}
      {error && <p className="history-error">{error}</p>}
      {!loading && !error && history.length === 0 && (
        <p className="history-message">No translations saved yet. Translate something to see history here.</p>
      )}

      <ul className="history-list">
        {history.map((item) => (
          <li key={item._id} className="history-item">
            <div className="history-meta">
              <span>
                {langName(item.sourceLang)} → {langName(item.targetLang)}
              </span>
              <span>{formatDate(item.createdAt)}</span>
            </div>
            <p className="history-source">{item.sourceText}</p>
            <p className="history-translated">{item.translatedText}</p>
            <button
              type="button"
              className="history-delete-btn"
              onClick={() => handleDelete(item._id)}
              title="Delete"
            >
              <i className="fas fa-trash" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
