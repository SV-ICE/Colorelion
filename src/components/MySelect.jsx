const MySelect = ({ textTypes, onChangeType }) => {
    return (
        <select className="formElement" onChange={onChangeType}>
            {textTypes.map((option) => {
                return (
                    <option key={option.type} value={option.type}>
                        {option.name}
                    </option>
                );
            })}
        </select>
    );
};
export default MySelect;