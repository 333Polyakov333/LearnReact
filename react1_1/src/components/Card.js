// JavaScript source code
import './Card.css';
import male from '../icons/male.png';
import female from '../icons/female.png';
function Card(props)
{
    return (
        <div className='card'>
            <img src={props.persone.photo} />
            <div className="name">{props.persone.name} {props.persone.surname}{props.persone.age}</div>
            <img class="pol" src={props.persone.pol == "male" ? male : female} />
        </div>
    )
}
export default Card;