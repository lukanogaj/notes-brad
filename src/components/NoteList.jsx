import './NoteList.css';
import Note from './Note';

const NoteList = ({ notes, deleteNote }) => {
	// check if notes exist , was submitted
	if (notes.length === 0) {
		return <p>No Notes Yet</p>;
	}
	return (
		<div className='note-list'>
			{notes.map((note) => (
				<Note
					key={note.id}
					note={note}
					deleteNote={deleteNote}
				/>
			))}
		</div>
	);
};

export default NoteList;
