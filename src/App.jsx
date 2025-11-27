import { useEffect, useState } from "react";
import "./App.css";
import MyInput from "./components/MyInput";
import MySelect from "./components/MySelect";
import ResultText from "./components/ResultText";
import { textTypes } from "./data/colorisationTypes";
import { colorizeText } from "./utils/coloriseText";
import { copyText } from "./utils/copyText";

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
        colorizeText(text, activeType, setResult);
    }, [text, activeType]);

    return (
        <div className="App">
            <form className="form">
                <MyInput onChangeHandler={onChangeHandler} value={text} />
                <MySelect textTypes={textTypes} onChangeType={onChangeType} />
                <ResultText text={result.flat()} />
            </form>
            <div className="controls">
                <button className="controlBtn copyBtn" type="button" onClick={() => copyText(result)}>Copy</button>
                <button className="controlBtn clearBtn" type="button" onClick={() => setText('')}>Clear</button>
            </div>
        </div>
    );
}

export default App;
