// JavaScript source code
import React from 'react';
import './Power.css';

function Power() {
    function calculate()
    {
        let baseElement = document.getElementById('power-base');
        let base = Number(baseElement.value);

        let exponentElement = document.getElementById('power-exponent');
        let exponent = Number(exponentElement.value);

        let resultElement = document.getElementById('power-result');

        let result = Math.pow(base, exponent);
        resultElement.innerText = 'Ответ: ' + result;
    }

    return (
        <div className="power-box" >
            <h3>2. Возведение в степень</h3>

            <input id="power-base" type="number" placeholder="Основание" />
            <span> в степени</span>
            <input id="power-exponent" type="number" placeholder="Степень " />
            <button onClick={calculate}>Посчитать</button>
            <p id="power-result"></p>
        </div>
    )
}
export default Power;