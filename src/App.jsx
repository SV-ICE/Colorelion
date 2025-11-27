import { useEffect, useState } from "react";
import "./App.css";
import MyButton from "./components/MyButton";
import MyInput from "./components/MyInput";
import MySelect from "./components/MySelect";
import ResultText from "./components/ResultText";
import { textTypes } from "./data/colorisationTypes";

function App() {
    const [text, setText] = useState("");
    const [activeType, setActiveType] = useState("default");
    const [result, setResult] = useState([]);

    const onChangeHandler = (e) => {
        setText((prevText) => e.target.value);
    };

    const onChangeType = (e) => {
        setActiveType((prevType) => e.target.value);
    };

    useEffect(() => {
        colorize(text);
    }, [text, activeType]);

    function colorize(text) {
        let result = text.split("");
        const outText = result.map((char) => {
            let color =
                activeType === "grey"
                    ? `rgb(${randomColor(activeType)})`
                    : `rgb(${randomColor(activeType)}, ${randomColor(
                          activeType
                      )}, ${randomColor(activeType)})`;
            return { color: color, symbol: char };
        });
        renderText(outText);
    }

    function renderText(text) {
        setResult((prev) => {
            return [text];
        });
    }

    function randomColor(type = "default") {
        switch (type) {
            case "pastel":
                return Math.floor(Math.random() * 75) + 180;
            case "neon":
                return Math.floor(Math.random() * 100) + 155;
            case "grey":
                const tempColor = Math.floor(Math.random() * 255) + 1;
                return `${tempColor}, ${tempColor}, ${tempColor}`;
            default:
                return Math.floor(Math.random() * 255) + 1;
        }
    }

    return (
        <div className="App">
            <form className="form">
                <MyInput onChangeHandler={onChangeHandler} value={text} />
                <MySelect textTypes={textTypes} onChangeType={onChangeType} />
                <MyButton className="btn formElement" type="submit" text="Colorize" />
                <ResultText text={result.flat()} />
            </form>
            <div className="controls">
                <MyButton className="controlBtn copyBtn" type="button" text="Copy" />
                <MyButton className="controlBtn clearBtn" type="button" text="Clear" />
            </div>
        </div>
    );
}

export default App;
