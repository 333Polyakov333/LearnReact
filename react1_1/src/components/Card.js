// JavaScript source code
import './Card.css';
import male from '../icons/male.png';
import female from '../icons/female.png';
function Card(props)
{
    if (!props.person) {
        return null;
    }
    return (
        <div className='card'>
            <img src={props.person.photo} alt={props.person.name} />
            <div className='name'>{props.person.name} {props.person.surname}{props.person.age}</div>
            <img className='pol' src={props.person.pol === "male" ? male : female} alt="Иконка пола" />
        </div>
    )
}
export default Card;