import { useState } from "react";

let UseState = () => {
    let [Count, setCount] = useState(0);
    let increment = () => {
        setCount(Count+1); //Incorrect Approach
    }
    let decrement = () => {
        setCount(prevCount => prevCount-1); //Correct approach
    }
    return(
        <div>
            <button onClick={increment} >Increment </button>
            <button onClick={decrement} >Decrement</button>
            <p>Count is : {Count}</p>
            <a href=""></a>
        </div>
    )
}

export default UseState;