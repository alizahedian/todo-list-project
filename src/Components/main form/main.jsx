import { useEffect, useState } from "react";
import Input from "../input/input"
import ItemsList from "../Items list/ItemsList"
import styles from "../main form/main.module.css"
import ThemeToggleButton from "../theme toggle button/ThemeToggleButton";

export default function Main(){
    let [inputs, setInputs] = useState(() => {
        const saved = localStorage.getItem("todos");
        if (saved) {
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) ? parsed.filter(item => item !== null) : [];
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(inputs));
    }, [inputs]);


    function sendToList(text, id){
        let repeat = inputs.some(input => input.todo == text);
        console.log(id);
        if(repeat){
            alert("این کار رو قبلا توی فهرست وارد کردی :)");
            return;
        }
        setInputs(pervInputs => {return [{todo: text, id: id, isDone: false}, ...pervInputs]});
        localStorage.setItem("todos", JSON.stringify(inputs));
    }

    function deletion(item){
        setInputs(pervInputs => pervInputs.filter(pervData => {return pervData.todo != item})
    );
        localStorage.setItem("todos", JSON.stringify(inputs));
        
    }

    function submitNewText(text, oldData, func){
        if(text.trim() == "") {
            alert("نمیشه مقدار ورودی خالی باشه :)");
            func(oldData);
            return
        };

        let repeat = inputs.some(input => input.todo == text.trim() && input.todo !== oldData);
        if(repeat){
            alert("این کار رو قبلا توی لیستت وارد کردی :)");
            func(oldData);
            return;
        }

        setInputs(pervInputs => {
            return pervInputs.map(pervData =>{
                if(pervData.todo == oldData){
                    return {...pervData, todo: text.trim()};
                }
                return pervData;
            }

            )
        }

        )
        
        localStorage.setItem("todos", JSON.stringify(inputs));
    }

    function doneHandler(text, isDone){
        setInputs(pervInputs =>{
            return pervInputs.map(pervData =>{
                if(pervData.todo == text){
                    return {...pervData, isDone: !isDone}
                }
                return pervData;
            }

            )
        }

        )
        localStorage.setItem("todos", JSON.stringify(inputs));
    }


    return (
        <section className={styles.container}>
            <section className={styles.toggleContainer}>
                <ThemeToggleButton />
            </section>
            <section className={styles.itemContainer}>
                <h1 className={styles.titr}>
                فهرست کارهای روزانه
                </h1>
                <Input sendToList={sendToList} />
                <ItemsList inputs={inputs} deletion={deletion} doneHandler={doneHandler} submitNewText={submitNewText}  />
            </section>
        </section>
    )
}