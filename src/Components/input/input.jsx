import { useState } from "react";
import styles from "./input.module.css";
import { v4 as uuidv4 } from 'uuid';

export default function Input(props){
    let [textInput, setTextInput] = useState("")
    function submit(){
        if (document.activeElement) {
            document.activeElement.blur();
        };
        if(textInput.trim() == ""){
            setTextInput("")
            alert("هنوز نگفتی چه کاری باید انجام بدی (:")
            return
        };
        props.sendToList(textInput.trim(), uuidv4());
        setTextInput("");
    }
    return (
        <section className={styles.inputWrapper}>
            <input className={styles.addButton} onClick={submit} type="button" value="افزودن" />

            <input onKeyUp={(e)=>{e.key=="Enter"? submit():""}}
            onChange={(e)=>{setTextInput(e.target.value)}}
            className={styles.textInput} value={textInput} type="textarea" 
            placeholder="امروز چه کاری باید انجام بدی؟" />
        </section>
    )
}