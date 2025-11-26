const ResultText = (props) => {
    return (
        <div className="coloredText">
            {props.text.map((char, index) => {
                return (
                    <span key={index} style={{ color: char.color }}>
                        {char.symbol}
                    </span>
                );
            })}
        </div>
    );
};

export default ResultText;
