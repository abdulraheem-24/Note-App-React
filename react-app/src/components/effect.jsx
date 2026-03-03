import { useEffect, useState } from "react";

export default function StateDisplay() {
    let states = {
        Kerala : 'tiruvananthapuram',
        Karnataka : 'banglure',
        Tamilnadu : 'chennai'
    }
    const [stateselect , setState] = useState('Kerala');
    const [capitalSelect, setCapital] = useState('tiruvananthapuram');

    const Display = (e) => {
        setState(e.target.value);
    }

    useEffect(() => setCapital(states[stateselect]),[stateselect])

    return (
        <div>
            <select onChange={Display}>
                <option value="Kerala">Kerala</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamilnadu">Tamilnadu</option>
            </select>

            <p>Selected State : {stateselect}</p>

            <p>Selected Capital : {capitalSelect}</p>

        </div>
    )
}