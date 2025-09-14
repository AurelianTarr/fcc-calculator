import React, {useState} from 'react'
import './App.css'

const App = () => {
    //State management using React's useState hook
    const [currentInput, setCurrentInput] = useState('0');
    const [formula, setFormula] = useState(' ');
    const [lastWasEquals, setLastWasEquals] = useState(false);

    //## HANDLER FUNCTIONS ##

    const handleNumber = (num) => {
        if (lastWasEquals) {
            //Start new calculation after equals
            setCurrentInput(num);
            setFormula('');
            setLastWasEquals(false);
            return;
        }

        //Replace initial '0' or append number
        if (currentInput === '0' || /[+\-*/]$/.test(currentInput)) {
            setCurrentInput(num);
        } else {
            setCurrentInput(prev => prev + num);
        }
    };

    const handleOperator = (op) => {
        //Use the previous result to start a new calculation
        if (lastWasEquals) {
            setFormula(currentInput + op);
            setCurrentInput(op);
            setLastWasEquals(false);
            return;
        } // Append the current number to the formula before adding the new operator,
        // unless the currentInput is already an operator.
        let formulaToProcess = formula;
        if (!/[+\-*/]$/.test(currentInput)) {
            formulaToProcess += currentInput;
        }

        // Handle consecutive operators based on the requirement
        if (op !== '-') {
            // If the new operator is not '-', replace any trailing operators with the new one.
            const newFormula = formulaToProcess.replace(/[+\-*/]+$/, '') + op;
            setFormula(newFormula);
        } else {
            // If the new operator is '-', just append it.
            // This allows for expressions like "5 * -5"
            const newFormula = formulaToProcess + op;
            setFormula(newFormula);
        }

        setCurrentInput(op);
    };


    const handleDecimal = () => {
        if (lastWasEquals) {
            // Start new calculation with "0."
            resetCalculator();
            setCurrentInput('0.');
            return;
        }
        // IF current input is an operator, start new number with "0."
        if (/[+\-*/]$/.test(currentInput)) {
            setCurrentInput('0.');
        } else if (!currentInput.includes('.')) {
            // Append decimal if not already present
            setCurrentInput(prev => prev + '.');
        }
    };

    const handleEquals = () => {
        if (lastWasEquals) return; // Prevent multiple equals presses

        // Finalize formula, removing any trailing operator
        let finalFormula = (formula + currentInput).replace(/[+\-*/]+$/, '');

        // Sanitize formula to prevent security issues with Function constructor
        finalFormula = finalFormula.replace(/[^0-9+\-*/().]/g, '');

        try {
            // Using Function constructor as a safer alternative to eval()
            const calculate = new Function('return ' + finalFormula);
            let result = calculate();
            result = parseFloat(result.toPrecision(15)); // Handle floating point precision

            setCurrentInput(result.toString());
            setFormula('');
            setLastWasEquals(true);
        } catch (_error) {
            setCurrentInput('Error');
            setFormula('');
        }
    };

    const resetCalculator = () => {
        setCurrentInput('0');
        setFormula('');
        setLastWasEquals(false);
    };

    //## RENDERING COMPONENTS ##

    return (
        <>
            <div className="calculator-contianer">
                <div className="calculator-wrapper">
                    <h1> React Calculator</h1>
                    <div className="calculator">
                        <div className="display-container">
                          
                            <div id="display" className="display">{currentInput}</div>
                        </div>
                        <div className="buttons">
                            {/* Row 1 */}
                            <button id="clear" className="btn btn-clear" onClick={resetCalculator}>AC</button>
                            <button id="divide" className="btn btn-operator" onClick={() => handleOperator('/')}>/</button>
                            <button id="multiply" className="btn btn-operator" onClick={() => handleOperator('*')}>*</button>

                            {/* Row 2 */}
                            <button id="seven" className="btn" onClick={() => handleNumber('7')}>7</button>
                            <button id="eight" className="btn" onClick={() => handleNumber('8')}>8</button>
                            <button id="nine" className="btn" onClick={() => handleNumber('9')}>9</button>
                            <button id="subtract" className="btn btn-operator" onClick={() => handleOperator('-')}>-</button>

                            {/* Row 3 */}
                            <button id="four" className="btn" onClick={() => handleNumber('4')}>4</button>
                            <button id="five" className="btn" onClick={() => handleNumber('5')}>5</button>
                            <button id="six" className="btn" onClick={() => handleNumber('6')}>6</button>
                            <button id="add" className="btn btn-operator" onClick={() => handleOperator('+')}>+</button>

                            {/* Row 4 */}
                            <button id="one" className="btn" onClick={() => handleNumber('1')}>1</button>
                            <button id="two" className="btn" onClick={() => handleNumber('2')}>2</button>
                            <button id="three" className="btn" onClick={() => handleNumber('3')}>3</button>
                            <button id="equals" className="btn btn-equals" onClick={handleEquals}>=</button>

                            {/* Row 5 */}
                            <button id="zero" className="btn btn-zero" onClick={() => handleNumber('0')}>0</button>
                            <button id="decimal" className="btn" onClick={handleDecimal}>.</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};


export default App;
