import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    let hasPrev = count > 0;

    function handleNextClick() {
        setCount(count + 1);
    }

    function handlePrevClick() {
        if (hasPrev) {
            setCount(count - 1);
        }
    }

    return (
        <>
            <button
                onClick={handleNextClick}
            >
                Next
            </button>
            <p>Текущее значение: {count}</p>
            <button
                onClick={handlePrevClick}
                disabled={!hasPrev}
            >
                Prev
            </button>
        </>
    )
}