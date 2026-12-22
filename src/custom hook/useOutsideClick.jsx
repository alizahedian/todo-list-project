import { useEffect } from "react";

function useOutsideClick(ref, callBack) {
    useEffect(
        ()=>{
            function handleClickOutside(event){
                if(ref.current && !ref.current.contains(event.target)){
                    callBack();
                }
            }

            document.addEventListener("mousedown", handleClickOutside);
            return () => {
                document.removeEventListener("mousedown", handleClickOutside);
            }

        },
        [ref, callBack]
    )
}

export default useOutsideClick;