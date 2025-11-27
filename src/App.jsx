import { useEffect, useState } from "react";
import "./App.css";
import MyButton from "./components/MyButton";
import MyInput from "./components/MyInput";
import MySelect from "./components/MySelect";
import ResultText from "./components/ResultText";
import { textTypes } from "./data/colorisationTypes";
import { colorizeText } from "./utils/coloriseText";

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
