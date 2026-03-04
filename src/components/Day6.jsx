import { useState } from "react";

let LoginToggle  = () => {
    let [IsLoggedIn, setIsLoggedIn] = useState(0);
    return(
        <div>
            <h1>
                {IsLoggedIn ? "Welcome!" : "Please Log in..."}
            </h1>
            {IsLoggedIn && "You are logged in.."}
            {!IsLoggedIn && "You aren't logged in..."}
            <button onClick={() => {setIsLoggedIn(!IsLoggedIn)}}>{IsLoggedIn ? "Logout" : "Login"}</button>
        </div>
    )
}

export default LoginToggle;