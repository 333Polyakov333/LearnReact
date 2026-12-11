// JavaScript source code
import './Card.css';
import male from '../icons/male.png';
import female from '../icons/female.png';
function Card(props)
{
    return (
        <div className='card'>
            <img src={props.persone.photo} alt={props.person.name} />
            <div className="name">{props.persone.name} {props.persone.surname}{props.persone.age}</div>
            <img class="pol" src={props.persone.pol === "male" ? male : female} alt="Иконка пола" />
        </div>
    )
}
export default Card;