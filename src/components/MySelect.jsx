const MySelect = (props) => {
	return (
		<select className="formElement" onChange={props.onChangeType}>
			{props.textTypes.map(option => {
				return (
					<option key={option.type} value={option.type}>{option.name}</option>
				)
			})}
		</select>
	)
}

export default MySelect;