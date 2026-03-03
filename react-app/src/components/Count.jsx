import { useState } from "react"


export default function Count () {
    const increase = () => {
        setCount(count + 1);
        console.log(count)
    }
    let [count , setCount] = useState(0)
    return (
        <>
        <h1 >count = {count}</h1>
        <button onClick={increase}>increase</button>
        </>
    )
}