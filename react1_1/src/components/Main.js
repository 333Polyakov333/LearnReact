// JavaScript source code
import './Main.css'
import Card from './Card';

function Main(props)
{
    return (
        <main>
            {/*<h1>Введение в React</h1>*/}
            {/*<p>React - это фреймворк для создания SPA.</p>*/}

            {

                props.db && props.db.map((person, index) => (
                    <Card key={index} person={person} />
                ))
            }
        </main>
    )
}
export default Main;