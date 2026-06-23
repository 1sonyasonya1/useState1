import { useState } from "react";

export default function TextToggle() {
    const firstText = 'Первый текст'
    const secondText = 'Второй текст'

    const [text, setText] = useState(firstText);

    function toggleText() {
        text === firstText ? setText(secondText) : setText(firstText);
    }

    return (
        <>
            <p>{text}</p>
            <button
                onClick={toggleText}
            >
                Поменять текст
            </button>
        </>

    )
}