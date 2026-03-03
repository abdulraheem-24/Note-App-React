import { useState } from "react";
import { useRef } from "react";

export default function Factfinding() {
    const inputValue = useRef();
    const [fact, setFact] = useState();
    const getFact = async () => {
        const value = inputValue.current.value;
        setFact(value);
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/1`);
        const text = await response.text();
        console.log(response)
    }
    return (
        <div>
            <input ref={inputValue} type="text" />
            <button onClick={getFact}>Get Fact</button>
            <br />
            <p>somthing : {fact}</p>
        </div>
    );
}