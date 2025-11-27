const MyInput = ({ onChangeHandler, value }) => {
    return (
        <input
            className="text formElement"
            type="text"
            placeholder="Paste your text here"
            onChange={onChangeHandler}
            value={value}
        />
    );
};

export default MyInput;