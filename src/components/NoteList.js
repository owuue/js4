import NoteItem from './NoteItem';

function NoteList({ notes, editingId, emptyText, onEdit, onSave, onCancel, onDelete, onTogglePin }) {
  if (notes.length === 0) {
    return <p className="muted">{emptyText}</p>;
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          isEditing={note.id === editingId}
          onEdit={() => onEdit(note.id)}
          onSave={(data) => onSave(note.id, data)}
          onCancel={onCancel}
          onDelete={() => onDelete(note.id)}
          onTogglePin={() => onTogglePin(note.id)}
        />
      ))}
    </ul>
  );
}

export default NoteList;
