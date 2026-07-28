import { useState } from 'react'
function MyCounter() {
    const [count, setCount] = useState(0);
    return (
        <d>
            <h3>Count: {count}</h3>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </d>
    )
}
export default MyCounter;