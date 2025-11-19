import { useState } from "react"

function Partall() {
    const [result, setResult] = useState('');
    const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    const handleInput = (e) => {
        setNumber(e.target.value);
        setResult('');
    };

    const checkNumber = () => {
        const num = Math.floor(Math.random() * number.length);

        if (isNaN(num)) {
            setResult('Please enter a valid number.');
        } else if (num % 2 === 0) {
            setResult(` ${num} er et partall.`);
        } else {
            setResult(`${num} er et oddetall.`);
        }
    };

    return (
        <div>
            <h2>Pertall sjekker</h2>
            <button onClick={checkNumber}>sjekk</button>
            {result && <p>{result}</p>}
        </div>
    );
}

export default Partall