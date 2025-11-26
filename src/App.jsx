import { useState } from "react";
import "./App.css";
import MyButton from "./components/MyButton";
import MyInput from "./components/MyInput";
import MySelect from "./components/MySelect";
import ResultText from "./components/ResultText";
import { textTypes } from "./data/colorisationTypes";

function App() {
    const [text, setText] = useState("");

    const onChangeHandler = (e) => {
        setText((prevText) => e.target.value);
    };

    return (
        <div className="App">
            <form className="form">
                <MyInput onChangeHandler={onChangeHandler} value={text} />
                <MySelect textTypes={textTypes} />
                <MyButton className="btn formElement" type="submit" text="Colorize" />
                <ResultText text={text} />
            </form>
            <div className="controls">
                <MyButton className="controlBtn copyBtn" type="button" text="Copy" />
                <MyButton className="controlBtn clearBtn" type="button" text="Clear" />
            </div>
        </div>
    );
}

export default App;
