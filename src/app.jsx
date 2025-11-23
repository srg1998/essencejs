/** @jsx createElement */
import { createElement, render, useState } from "./essence.js";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
}

render(<Counter />, document.getElementById("root"));
