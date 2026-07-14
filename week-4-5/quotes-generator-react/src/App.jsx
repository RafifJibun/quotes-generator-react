import { useState, useEffect } from "react";
import "./App.css";
const DELETE_ANIMATION_DURATION = 300;

function App() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("-");
  const [savedQuotes, setSavedQuotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState({
    text: "",
    type: "",
  });
  const [deleteId, setDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function getQuote() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      if (!response.ok) {
        throw new Error("Failed to fetch quote");
      }

      const data = await response.json();

      setQuote(data.quote);
      setAuthor(`~ ${data.author}`);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch quote", "error");
    } finally {
      setLoading(false);
    }
  }

  function saveQuote() {
    const newQuote = {
      id: Date.now(),
      quote,
      author,
      savedAt: new Date().toISOString(),
    };

    const alreadySaved = savedQuotes.some(
      (item) => item.quote === newQuote.quote,
    );

    if (alreadySaved) {
      showMessage("Quote sudah disimpan", "warning");
      return;
    }

    const updateQuotes = [...savedQuotes, newQuote];
    setSavedQuotes(updateQuotes);

    localStorage.setItem("savedQuotes", JSON.stringify(updateQuotes));
    showMessage("Quote berhasil disimpan", "success");
  }

  function deleteQuote(id) {
    setDeletingId(id);
    setTimeout(() => {
      const updateQuotes = savedQuotes.filter((item) => item.id !== id);
      setSavedQuotes(updateQuotes);
      localStorage.setItem("savedQuotes", JSON.stringify(updateQuotes));
      setDeletingId(null);
      showMessage("Quote berhasil dihapus", "delete");
    }, DELETE_ANIMATION_DURATION);
  }

  async function copyQuote() {
    const text = `${quote}\n\n${author}`;
    try {
      await navigator.clipboard.writeText(text);
      showMessage("Quote berhasil disalin", "success");
    } catch (error) {
      showMessage("Gagal menyalin quote", "error");
    }
  }

  function showMessage(text, type) {
    setToast({ text, type });

    setTimeout(() => {
      setToast({
        text: "",
        type: "",
      });
    }, 2000);
  }

  function formatDate(date) {
    const formatted = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
    return formatted.replace(",", " •");
  }

  useEffect(() => {
    const saved = localStorage.getItem("savedQuotes");
    if (saved) {
      const quotes = JSON.parse(saved);
      if (Array.isArray(quotes)) {
        setSavedQuotes(quotes);
      }
    }
    getQuote();
  }, []);

  const filteredQuotes = savedQuotes.filter(
    (item) =>
      item.quote.toLowerCase().includes(search.toLowerCase()) ||
      item.author.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="container">
      {toast.text && <div className={`toast ${toast.type}`}>{toast.text}</div>}

      <h1>Random Quotes</h1>
      <blockquote>{quote}</blockquote>
      <p>{author}</p>
      {error && <p className="error">{error}</p>}

      <div className="button-group">
        <button onClick={getQuote} className="btn-primary" disabled={loading}>
          {loading ? "Generating..." : "Generate Quote"}
        </button>

        <button onClick={saveQuote} className="btn-secondary">
          Save Quote
        </button>

        <button onClick={copyQuote} className="btn-copy" disabled={loading}>
          Copy Quote
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search saved quotes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        {search && (
          <button className="clear-search" onClick={() => setSearch("")}>
            X
          </button>
        )}
      </div>

      <div className="saved-header">
        <h2>Saved Quotes</h2>
        <span>
          ({filteredQuotes.length} / {savedQuotes.length})
        </span>
      </div>

      {savedQuotes.length === 0 ? (
        <p className="empty">Belum ada quote yang disimpan</p>
      ) : filteredQuotes.length === 0 ? (
        <p className="empty">Quote tidak ditemukan</p>
      ) : (
        filteredQuotes.map((item, index) => (
          <div
            key={item.id}
            className={`saved-card ${deletingId === item.id ? "deleting" : ""}`}
          >
            <p>{item.quote}</p>
            <small>{item.author}</small>

            {item.savedAt && (
              <p className="saved-date">🕒 {formatDate(item.savedAt)}</p>
            )}

            <button onClick={() => setDeleteId(item.id)}>Delete</button>
          </div>
        ))
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Quote?</h3>

            <p>Are you sure you want to delete this quote?</p>

            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setDeleteId(null)}>
                Cancel
              </button>
              <button
                className="delete-btn"
                onClick={() => {
                  deleteQuote(deleteId);
                  setDeleteId(null);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
