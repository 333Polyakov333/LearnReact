// JavaScript source
import './Nav.css';

function Nav(props)
{
    return(
    <nav>
        <ul>
            {
                Object.keys(props.menu).map
                    (
                        element =>
                        {
                            return <li key={ element } ><a href={ props.menu[element] }> </a>{ element }</li>
                        }
                    )
            }
        </ul>
        </nav>
    )
}
export default Nav;