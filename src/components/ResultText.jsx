const ResultText = ({ text }) => {
    return (
        <div className="coloredText">
            {text.map((char, index) => {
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