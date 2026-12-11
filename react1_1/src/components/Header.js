// JavaScript source code
import logo from '../logo.svg';
function Header()
{
    return(
        <header className="App-header">
            <img src={logo} className="App-logo" alt="logo" />
          
                Edit <code>src/App.js</code> and save to reload.
          
            <a
                className="App-link"
                href="https://reactjs.org"
                target="_blank"
                rel="noopener noreferrer"
            >
                Learn React
            </a>
        </header>
    )
}
export default Header;