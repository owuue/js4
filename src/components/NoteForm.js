import { useState } from 'react';

function NoteForm({ initial = { title: '', text: '' }, submitLabel, onSubmit, onCancel, resetOnSubmit = false }) {
  const [title, setTitle] = useState(initial.title);
  const [text, setText] = useState(initial.text);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Введіть заголовок нотатки');
      return;
    }
    setError('');
    setSaving(true);
    const ok = await onSubmit({ title: title.trim(), text: text.trim() });
    setSaving(false);
    if (ok && resetOnSubmit) {
      setTitle('');
      setText('');
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <label>
        Заголовок
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError('');
          }}
        />
      </label>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      <label>
        Текст
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Збереження…' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Скасувати
          </button>
        )}
      </div>
    </form>
  );
}

export default NoteForm;
