import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './playersList'

function App() {
  return (
    <div className="App"> style={{ backgroundColor: '#f8f9fa}', minHeight: '100vh', paddingTop: '20px'}}>
      <h1 className="text-center my-4">Walyn's Wall of Fame</h1>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
