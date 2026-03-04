import { useState } from "react";

function Counter() {
    let [Count, setCount] = useState(0);
    let increment = () => {
        setCount(prevCount => prevCount+1);
    }
    let decrement = () => {
        setCount(prevCount => prevCount-1);
    }
    return(
        <div>
            <h2>Counter App</h2>
            <h1>{Count}</h1>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </div>
    )
}

export default Counter;