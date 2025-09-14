const SelectInput = ({ label, name, value, onChange, options }) => {
	return (
		<div className='mb-4'>
			<label
				htmlFor={name}
				className='label-block'>
				{label}
			</label>
			<select
				name={name}
				className='input-select'
				value={value}
				onChange={onChange}>
				{options.map((option) => (
					<option
						key={option.value}
						value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
};

export default SelectInput;
