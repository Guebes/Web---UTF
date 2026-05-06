import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Link, Routes} from 'react-router-dom';
import Home from './Abas/Home';
import Users from './Abas/Users'; 
import InfoUsers from './Abas/InfoUsers';

function App() {
  return (
    <Router>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Users">Lista de usuarios</Link></li>
        <li><Link to="/Sobre">Sobre</Link></li>
      </ul>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Users" element={<Users/>}/>
        <Route path="/InfoUsers/:id" element={<InfoUsers/>}/>
      </Routes>

    </Router>
  );
}

export default App;