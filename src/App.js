import { useEffect, useMemo, useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import * as api from './api/notesApi';

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .fetchNotes()
      .then((data) => {
        if (!cancelled) setNotes(data);
      })
      .catch(() => {
        if (!cancelled) setError('Сервер недоступний. Запустіть його командою npm run api і оновіть сторінку.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const addNote = async ({ title, text }) => {
    const now = new Date().toISOString();
    try {
      const created = await api.createNote({ title, text, pinned: false, createdAt: now, updatedAt: now });
      setNotes((prev) => [created, ...prev]);
      return true;
    } catch {
      setError('Не вдалося додати нотатку. Перевірте, чи запущено сервер.');
      return false;
    }
  };

  const saveNote = async (id, { title, text }) => {
    const current = notes.find((n) => n.id === id);
    if (!current) return false;
    try {
      const saved = await api.updateNote({ ...current, title, text, updatedAt: new Date().toISOString() });
      setNotes((prev) => prev.map((n) => (n.id === id ? saved : n)));
      setEditingId(null);
      return true;
    } catch {
      setError('Не вдалося зберегти зміни. Перевірте, чи запущено сервер.');
      return false;
    }
  };

  const removeNote = async (id) => {
    try {
      await api.deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (editingId === id) setEditingId(null);
    } catch {
      setError('Не вдалося видалити нотатку. Перевірте, чи запущено сервер.');
    }
  };

  const togglePin = async (id) => {
    const current = notes.find((n) => n.id === id);
    if (!current) return;
    try {
      const saved = await api.patchNote(id, { pinned: !current.pinned });
      setNotes((prev) => prev.map((n) => (n.id === id ? saved : n)));
    } catch {
      setError('Не вдалося змінити закріплення. Перевірте, чи запущено сервер.');
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes
      .filter((n) => !q || n.title.toLowerCase().includes(q) || n.text.toLowerCase().includes(q))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt));
  }, [notes, query]);

  const pinnedCount = notes.filter((n) => n.pinned).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Нотатки</h1>
        <p className="stats">
          Усього: {notes.length}, закріплено: {pinnedCount}
        </p>
      </header>

      {error && (
        <p className="alert" role="alert">
          {error}
          <button className="link" onClick={() => setError('')}>
            Закрити
          </button>
        </p>
      )}

      <main className="layout">
        <section aria-labelledby="new-note">
          <h2 id="new-note">Нова нотатка</h2>
          <NoteForm submitLabel="Додати нотатку" onSubmit={addNote} resetOnSubmit />
        </section>

        <section aria-labelledby="all-notes">
          <h2 id="all-notes">Усі нотатки</h2>
          <input
            type="search"
            className="search"
            placeholder="Пошук за заголовком і текстом"
            aria-label="Пошук нотаток"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading ? (
            <p className="muted">Завантаження…</p>
          ) : (
            <NoteList
              notes={visible}
              editingId={editingId}
              emptyText={query ? 'Нічого не знайдено.' : 'Нотаток ще немає. Додайте першу у формі ліворуч.'}
              onEdit={setEditingId}
              onSave={saveNote}
              onCancel={() => setEditingId(null)}
              onDelete={removeNote}
              onTogglePin={togglePin}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
