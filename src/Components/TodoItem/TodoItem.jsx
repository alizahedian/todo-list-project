import { useEffect, useRef, useState } from "react"
import styles from "./TodoItem.module.css"
import useOutsideClick from "../../custom hook/useOutsideClick";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { faCheck, faPencil } from "@fortawesome/free-solid-svg-icons";

export default function TodoItem(props){

    let [isEditing, setIsEditing] = useState(false);
    let [editingText, setEditingText] = useState(props.input);

    let [spanClicked , setSpanClicked] = useState(false);
    let spanRef = useRef(null);
    let editTextArea = useRef(null);
    let [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useOutsideClick(spanRef, () => {
        setSpanClicked(false);
        setIsEditing(false);
        setEditingText(props.input);
    })

    function editInputHandler(){
        setIsEditing(false);
        setSpanClicked(false);
        props.submitNewText(editingText, props.input, setEditingText);

    }

    useEffect(() => {
        const textarea = editTextArea.current;
        if(!textarea || !isEditing) return;

        textarea.style.height = "0px";
        textarea.style.height = `${textarea.scrollHeight}px`;

        const tempValue = textarea.value;
        textarea.value = "";
        textarea.value = tempValue;

    },
    [editingText, isEditing, windowSize]
    )

    useEffect(() => {

        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        }

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);


    
    return(
        <section id={props.id} className={styles.todoItem} ref={spanRef}>
            {isEditing? 
                <section className={styles.editWrapper}>
                    <textarea onChange={(e) => {setEditingText(e.target.value)}}
                        onKeyDown={(e) => {
                            if(e.key != "Enter") return;
                            editInputHandler();
                            
                        }} ref={editTextArea} value={editingText}
                        className={styles.editInput} autoFocus rows={1} />

                    <section className={styles.checkMarkContainer} >
                        <span className={styles.checkMark} onClick={editInputHandler} >
                            <FontAwesomeIcon icon={faCheck} />
                        </span>
                    </section>
                </section>
            :
                <>
                    <section className={`${styles.editingContainer} ${props.isDone ? "hidden" : ""}`}>
                        {spanClicked && (
                        <>
                            <FontAwesomeIcon onClick={() => {setIsEditing(true)}}
                                icon={faPencil} className={`${styles.editingIcons} ${styles.pencil}`} />
                            <FontAwesomeIcon onClick={() => {props.deletion(props.input)}}
                                icon={faTrashCan} className={`${styles.editingIcons} ${styles.trashCan}`} />
                        </>
                        )}

                        {!spanClicked && <span onClick={() => {setSpanClicked(true)}} className={styles.overflowIcon}>...</span>}
                    </section>

                    <section className={`${styles.todoTextContainer} ${spanClicked? styles.moving : ""}`}>

                        <p className={styles.todoText}>
                            <span className={`${styles.todoTextInner} ${props.isDone ? styles.doneLine : ""}`}>{props.input}</span>
                        </p>
                        <section className={styles.checkItemContainer} onClick={() => {props.doneHandler(props.input, props.isDone)}}>
                            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.checkSvg} >
                                <path pathLength="100"
                                    d="M4 12 L9 17 L20 6"
                                    className={
                                        `${styles.checkPath} ${
                                            props.isDone? styles.checkPathDone : styles.checkPathUndone
                                        }`
                                    }
                                />
                            </svg>
                        </section> 
                    </section>
                </>
            }
        </section>
    )
}