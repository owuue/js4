import NoteForm from './NoteForm';

const formatDate = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'medium', timeStyle: 'short' });

function NoteItem({ note, isEditing, onEdit, onSave, onCancel, onDelete, onTogglePin }) {
  if (isEditing) {
    return (
      <li className="note editing">
        <NoteForm
          initial={{ title: note.title, text: note.text }}
          submitLabel="Зберегти зміни"
          onSubmit={onSave}
          onCancel={onCancel}
        />
      </li>
    );
  }

  const edited = note.updatedAt !== note.createdAt;

  return (
    <li className={note.pinned ? 'note pinned' : 'note'}>
      <h3>{note.title}</h3>
      {note.text && <p className="note-text">{note.text}</p>}
      <p className="meta">
        {edited ? 'Змінено' : 'Створено'}: {formatDate.format(new Date(note.updatedAt))}
      </p>
      <div className="actions">
        <button onClick={onTogglePin} aria-pressed={note.pinned}>
          {note.pinned ? 'Відкріпити' : 'Закріпити'}
        </button>
        <button onClick={onEdit}>Редагувати</button>
        <button className="danger" onClick={onDelete}>
          Видалити
        </button>
      </div>
    </li>
  );
}

export default NoteItem;
