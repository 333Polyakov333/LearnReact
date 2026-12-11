// JavaScript source code
import React from 'react';
import './Factorial.css';

function Factorial()
{
    function calculate()
    {
        let inputElement = document.getElementById('fact-input');
        let number = Number(inputElement.value);
        let resultNumber = document.getElementById('fact-result');

        if (number < 0)
        {
            resultNumber.innerText = 'Число должно быть больше 0';
            return;
        }
        let result = 1;
        for (let i = 1; i <= number; i++)
        {
            result *= i;
        }
        resultNumber.innerText = 'Ответ: ' + result;
    }

    return (
        <div className="factorial-box" >
            <h3>1. Факториал</h3>
            <input id="fact-input" type="number" />
            <button onClick={calculate}>Посчитать</button>
            <p id="fact-result"></p>
        </div>
    )
}
export default Factorial;