import { useState, useEffect } from "react";

const API = (import.meta.env.VITE_API_URL || "") + "/api/todos";

export default function Todos() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((data) => setList((prev) => (prev.length ? prev : Array.isArray(data) ? data : [])))
      .catch(() => setError("Can't reach the server right now. Please try again in a moment."))
      .finally(() => setLoading(false));
  }, []);

  const add = async () => {
    if (!text.trim()) return;
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const todo = await res.json();
      setList((prev) => [...prev, todo]);
      setText("");
      setError("");
    } catch {
      setError("Couldn't save that todo. Check your connection and try again.");
    }
  };

  return (
    <main className="card">
      <header className="top">
        <span className="logo" aria-hidden="true">✓</span>
        <div>
          <h1>My Todos</h1>
          <p className="tagline">A small full-stack app, tested and deployed.</p>
        </div>
      </header>

      <div className="badges" aria-label="Project highlights">
        <span>React</span>
        <span>Express</span>
        <span>CI tested</span>
        <span>Live on Vercel</span>
      </div>

      <div className="row">
        <input
          placeholder="New todo"
          aria-label="New todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <button onClick={add}>Add</button>
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      <section aria-live="polite">
        {loading ? (
          <p className="hint">Loading your todos. The server may take a moment to wake up.</p>
        ) : list.length === 0 ? (
          <p className="hint empty">Nothing here yet. Type a task above to get started.</p>
        ) : (
          <>
            <p className="count">{list.length} {list.length === 1 ? "task" : "tasks"}</p>
            <ul>
              {list.map((t) => <li key={t.id}>{t.text}</li>)}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}
