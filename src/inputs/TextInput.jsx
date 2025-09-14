const TextInput = ({ label, name, value, onChange, required = false }) => {
	return (
		<div className='mb-4'>
			<label
				htmlFor={name}
				className='label-block'>
				{label}
			</label>
			<input
				name={name}
				type='text'
				className='input-border'
				value={value}
				onChange={onChange}
				required={required}
			/>
		</div>
	);
};

export default TextInput;
