
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Main from './components/Main';
import Footer from './components/Footer';
import data from './db.json';
function App() {
    let menu =
    {
            "Главная" :  "/index",
            "Новости" :  "/shop",
            "О компании" :  "/news",
            "Контакты" :  "/about",
            "Магазин" :  "/contacts",
    }

    let db = data.people;
  return (
      <div className="App">
          <Header />
          <Nav menu={ menu } />
          <Main db ={ db } />
          <Footer />
          
    </div>
  );
}

export default App;
