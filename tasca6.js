renderApp();

function renderApp() {
  const app = document.getElementById('app');

  function Scoreboard() {
    const [player, setPlayer] = React.useState({
      firstName: 'Ranjani',
      lastName: 'Shettar',
      score: 10,
    });
  
    function handlePlusClick() {
      const puntos = player.score + 1;
      console.log(player.score);
      setPlayer({
        ...player,
        score: puntos,
      })
      // Aqui no se puede modificar el estado directamente, hay que usar la función setPlayer para actualizarlo, y pasarle un nuevo objeto con el nuevo valor del score.
    }
  
    function handleFirstNameChange(e) {
      setPlayer({
        ...player,
        firstName: e.target.value,
      });
    }
  
    function handleLastNameChange(e) {
      setPlayer({
        ...player,
        lastName: e.target.value
      });
      // Le faltaba el ...player para mantener el resto de las propiedades del estado, y solo actualizar la lastName.
    }
  
    return (
      <>
        <label>
          Score: <b>{player.score}</b>
          {' '}
          <button onClick={handlePlusClick}>
            +1
          </button>
        </label>
        <br /><br />
        <label>
          First name:
          <input
            value={player.firstName}
            onChange={handleFirstNameChange}
          />
        </label>
        <label>
          Last name:
          <input
            value={player.lastName}
            onChange={handleLastNameChange}
          />
        </label>
      </>
    );
  }

  const root = ReactDOM.createRoot(app);
  root.render(<Scoreboard />);
}