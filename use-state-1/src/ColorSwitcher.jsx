import { useState } from "react";
import './ColorSwitcher.css';

export default function ColorSwitcher() {
    const colors = ['red', 'blue', 'yellow', 'purple', 'green']
    const [index, setIndex] = useState(0);

    const isLastColor = index === colors.length - 1;

    function switchColor() {
        if (isLastColor) {
            setIndex(0);
        } else {
            setIndex(index + 1);

        }
    }

    return (
        <div
            className="block"
            onClick={switchColor}
            style={{ backgroundColor: colors[index] }}
        >
        </div>
    )
}