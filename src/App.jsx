import "./App.css";
import MyButton from "./components/MyButton";
import MyInput from "./components/MyInput";
import MySelect from "./components/MySelect";
import ResultText from "./components/ResultText";
import { textTypes } from "./data/colorisationTypes";

function App() {
    return (
        <div className="App">
            <form className="form">
                <MyInput
                    className="text formElement"
                    type="text"
                    placeholder="Paste your text here"
                />
                <MySelect textTypes={textTypes} />
                <MyButton className="btn formElement" type="submit" text="Colorize" />
                <ResultText
                    className="coloredText"
                    text="Your colorized text might be here!"
                />
            </form>
            <div className="controls">
                <MyButton className="controlBtn copyBtn" type="button" text="Copy" />
                <MyButton className="controlBtn clearBtn" type="button" text="Clear" />
            </div>
        </div>
    );
}

export default App;
