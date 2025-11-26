const ResultText = (props) => {
    return (
        <div className="coloredText">
            {props.text || "Your colorized text might be here!"}
        </div>
    );
};

export default ResultText;
