import { useState } from 'react';
import TextInput from '../inputs/TextInput';
import SelectInput from '../inputs/SelectIInput';
import TextAreaInput from '../inputs/TextAreaInput';
import './NoteForm.css';
const NoteForm = ({ notes, setNotes }) => {
	const [tasks, setTasks] = useState(() => {
		const tasks = JSON.parse(localStorage.getItem('tasks'));
		return tasks || [];
	});

	const [isFormVisible, setIsFormVisible] = useState(false);
	const handleChange = (e) => {
		setFormData(e.target.value);
	};

	return (
		<>
			{/* Toggle button */}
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
