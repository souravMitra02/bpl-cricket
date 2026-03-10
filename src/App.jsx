
import './App.css';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers';
import Navbar from './components/Navbar/Navbar';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';

function App() {

  const feachPlayers = async () => {
    const res = await fetch('/players.json')
   return res.json()
}


  return (
    <>
      <Navbar></Navbar>
      <AvailablePlayers feachPlayers={feachPlayers}></AvailablePlayers>
      <SelectedPlayers></SelectedPlayers>
     
    </>
  )
}

export default App
