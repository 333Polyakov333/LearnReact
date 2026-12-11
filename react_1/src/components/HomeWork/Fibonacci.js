// JavaScript source code
import React from 'react';
import './Fibonacci.css'; 

function Fibonacci()
{
    function generate()
    {
        let count = Number(document.getElementById('fibonacci-count').value);
        let resultElement = document.getElementById('fibonacci-result');

        if (count <= 0)
        {
            resultElement.innerText = 'Число должно быть больше 0';
            return;
        }
        let a = 0;
        let b = 1;
        let numbers = [];

        for (let i = 0; i < count; i++)
        {
            numbers.push(a);
            let next = a + b;
            a = b;
            b = next;
        }
        resultElement.innerText = 'Ответ: ' + numbers.join(', ');
    }
    return (
        <div className="fibonacci-box" >
            <h3>3.Фибоначчи</h3>
            <input id="fibonacci-count" type="number" placeholder="Количество чисел" />
            <button onClick={generate}>Создать</button>
            <p id="fibonacci-result"></p>
        </div>
    )
}
export default Fibonacci;