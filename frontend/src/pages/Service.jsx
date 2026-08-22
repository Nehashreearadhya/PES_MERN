import React from "react";
import useCounter from "../useCounter";

function Service() {
    const { count, increment, decrement, reset } = useCounter();

    return (
        <div>
            <h1>Custom Counter</h1>

            <h3>Count: {count}</h3>

            <button onClick={increment}>Increment</button>

            <button onClick={decrement}>Decrement</button>

            <button onClick={reset}>Reset</button>
        </div>
    );
}

export default Service;