import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from './playersList'
import players from './players'
import Player from './player'

function App() {
  return (
    <div style={{ backgroundColor: '#f8f9fa}', minHeight: '100vh', paddingTop: '20px'}}>
      <h1 className="text-center my-4">Walyn's Wall of Fame</h1>
      <PlayersList />
      </div>
  );
}
        
export default App;
