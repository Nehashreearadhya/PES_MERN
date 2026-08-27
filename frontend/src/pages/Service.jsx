import React from "react";
import useCounter from "../useCounter";
import Task from "./Task"

function Service() {
    const { count, increment, decrement, reset } = useCounter();

    return (
        <div>
            <h1>Custom Counter</h1>

            <h3>Count: {count}</h3>

            <button onClick={increment}>Increment</button>

            <button onClick={decrement}>Decrement</button>

            <button onClick={reset}>Reset</button>
        <Task/>
        </div>
    );
}

export default Service;