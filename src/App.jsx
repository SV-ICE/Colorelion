import { useEffect, useState, useMemo } from "react";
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
    const [isNotify, setIsNotify] = useState("");

    const onChangeHandler = (e) => {
        setText(e.target.value);
    };

    const onChangeType = (e) => {
        setActiveType(e.target.value);
    };

    const onClear = (text) => {
        setText("");
        setIsNotify(text);
    };

    const result = useMemo(() => {
        return colorizeText(text, activeType);
    }, [text, activeType]);

    useEffect(() => {
        if (isNotify) {
            const timer = setTimeout(() => {
                setIsNotify("");
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [isNotify]);

    return (
        <div className="App">
            {!!isNotify && <p className="notify">{isNotify}</p>}
            <form className="form">
                <MyInput onChangeHandler={onChangeHandler} value={text} />
                <MySelect textTypes={textTypes} onChangeType={onChangeType} />
                <ResultText text={result} />
            </form>
            <div className="controls">
                <button
                    className="controlBtn copyBtn"
                    type="button"
                    onClick={() => copyText(result, setIsNotify, "Записи скопированы!")}>
                    Copy
                </button>
                <button
                    className="controlBtn clearBtn"
                    type="button"
                    onClick={() => onClear("Записи очищены!")}>
                    Clear
                </button>
            </div>
        </div>
    );
}

export default App;
