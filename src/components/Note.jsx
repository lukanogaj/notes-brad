const Note = ({ note, deleteNote }) => {
	return (
		<div
			className='note-item'
			style={{
				borderLeftColor:
					note.priority === 'High'
						? 'red'
						: note.priority === 'Medium'
						? 'orange'
						: 'green',
			}}>
			<h3>{note.title}</h3>
			<p>
				<strong>Category:</strong> {note.category}
			</p>
			<p>
				<strong>Priority:</strong> {note.priority}
			</p>
			<p>{note.description}</p>
			<button
				onClick={() => deleteNote(note.id)}
				className='btn-delete-notes'>
				🗑️ Delete Note
			</button>
		</div>
	);
};

export default Note;
