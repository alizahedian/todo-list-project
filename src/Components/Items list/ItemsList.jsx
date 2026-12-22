import { faSmile } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import styles from "./ItemsList.module.css"
import TodoItem from '../TodoItem/TodoItem'
export default function ItemsList(props){

    return(
        <section className={`${styles.itemsList} md:max-h-[40vh]`}>
            {props.inputs.length == 0 ? <h2 className='text-blue-500 dark:text-red-500 text-[18px] p-1.5'>فعلا کاری برای انجام دادن نداری 
            <FontAwesomeIcon  icon={faSmile} className='text-[25px] align-middle'/>
            </h2>
            : props.inputs.map((input)=>{
                return <TodoItem key={input.id} id={input.id} input={input.todo} isDone={input.isDone} doneHandler={props.doneHandler} deletion={props.deletion} submitNewText={props.submitNewText}/>
            })}
        </section>
    )
}