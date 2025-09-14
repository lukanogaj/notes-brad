const TextAreaInput = ({ label, name, value, onChange, required }) => {
	return (
		<div className='mb-4'>
			<label
				htmlFor={name}
				className='label-block'>
				{label}
			</label>
			<textarea
				name={name}
				className='input-border'
				value={value}
				onChange={onChange}></textarea>
		</div>
	);
};

export default TextAreaInput;
