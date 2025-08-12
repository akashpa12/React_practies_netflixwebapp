//import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Banner from './Components/Banner/Banner';
import Row from './Components/RowPost/Row';
import {action,originals} from './urls'

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Banner/>
      <Row url={originals} title ='Netflix Orginals'/>
      <Row url={action} title='Action Movies' isSmall/>
    </div>
  );
}

export default App;
