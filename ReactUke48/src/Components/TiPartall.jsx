import { useState } from "react"

function tiPartall() {
    const [result, setResult] = useState('');
    const numbers = [13, 50, 44, 27, 11, 77, 90, 80, 69, 56]
    
    const checkNumber = () => {
        const filteredEvenNumbers = numbers.filter(num => num % 2 === 0);
        setResult(filteredEvenNumbers);
    };

    return (
        <div>
            <h2>Pertall velger for en array</h2>
            <button onClick={checkNumber}>sjekk</button>
            {result.length > 0 && ( <p>Even numbers in the array: {result.join(', ')}</p>)}
        </div>
    );
}

export default tiPartall