import { useState } from "react";

let InputExample = () => {
    const [text, setText] =useState("");
    let [count, setCount] = useState(0);
    function handleChange(event) {
        setText(event.target.value)
    }

    function handleIncrement(value){
        setCount(count+ value);
    }


    return(
          
        <div>
            {/* <input type="text" onChange={handleChange} />
            <p>You Typed: {text} </p> */}
            <h2>Count:{count}</h2>
            <button onClick={()=>handleIncrement(1)}>+1</button>
            <button onClick={()=>handleIncrement(5)}>+5</button>
            
        </div>
    )
}



export default InputExample;