const MyInput = (props) => {
    return (
        <input
            className="text formElement"
            type="text"
            placeholder="Paste your text here"
            onChange={props.onChangeHandler}
        />
    );
};

export default MyInput;
