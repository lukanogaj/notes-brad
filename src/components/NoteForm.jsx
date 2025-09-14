import { useState } from 'react';
import TextInput from '../inputs/TextInput';
import SelectInput from '../inputs/SelectIInput';
import TextAreaInput from '../inputs/TextAreaInput';
import './NoteForm.css';
const NoteForm = ({ notes, setNotes }) => {
	const [formData, setFormData] = useState({
		title: '',
		category: 'Work',
		priority: 'Medium',
		description: '',
	});
	const [isFormVisible, setIsFormVisible] = useState(false);
	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Form Submitted:', formData);
		// validation if don't have title and description wont submit === code below
		if (!formData.title || !formData.description) return;
		// Create note object and spread across formData
		const newNote = {
			id: Date.now(),
			...formData,
		};
		// Add notes to state
		setNotes([newNote, ...notes]);
		// Reset the form data
		setFormData({
			title: '',
			category: 'Work',
			priority: 'Medium',
			description: '',
		});
	};
	return (
		<>
			{/* Toogle button */}
			<button
				onClick={() => setIsFormVisible(!isFormVisible)}
				className='toggle-button'>
				{isFormVisible ? 'Hide Form Ⅹ' : 'Add New Note  ➕'}
			</button>
			{/* Form */}
			{isFormVisible && (
				<form
					onSubmit={handleSubmit}
					className='mb-6'>
					<TextInput
						label='Title'
						name='title'
						value={formData.title}
						onChange={handleChange}
						required
					/>
					<SelectInput
						label='Priority'
						name='priority'
						value={formData.priority}
						onChange={handleChange}
						options={[
							{ value: 'High', label: '🔴 High' },
							{ value: 'Medium', label: '🟡 Medium' },
							{ value: 'Low', label: '🟢 Low' },
						]}
					/>
					<SelectInput
						label='Category'
						name='category'
						value={formData.category}
						onChange={handleChange}
						options={[
							{ value: 'Work', label: '📁 Work' },
							{ value: 'Personal', label: '🏠 Personal' },
							{ value: 'Ideas', label: '💡 Ideas' },
						]}
					/>
					<TextAreaInput
						label='Description'
						name='description'
						value={formData.description}
						onChange={handleChange}
						required
					/>
					<button className='btn-submit-form'>Add Note</button>
				</form>
			)}
		</>
	);
};

export default NoteForm;
