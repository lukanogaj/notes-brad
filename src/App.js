import { useState, useEffect } from 'react';
import './App.css';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

function App() {
	const [notes, setNotes] = useState(() => {
		const notes = JSON.parse(localStorage.getItem('notes'));
		return notes || [];
	});
	useEffect(() => {
		localStorage.setItem('notes', JSON.stringify(notes));
	}, [notes]);

	const deleteNote = (id) => {
		const confirmDelete = window.confirm(
			'Are you sure you want to delete this note'
		);
		if (confirmDelete) {
			setNotes(notes.filter((note) => note.id !== id));
		}
	};

	return (
		<div className='App'>
			<h2>📝 Notes App</h2>

			<NoteForm
				notes={notes}
				setNotes={setNotes}
			/>
			<NoteList
				notes={notes}
				deleteNote={deleteNote}
			/>
		</div>
	);
}

export default App;
