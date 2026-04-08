renderApp();

function renderApp() {
    const app = document.getElementById('app');

    function FeedbackForm() {
      
        function handleClick() {
          let name = prompt('What is your name?');
          alert(`Hello, ${name}!`);
        }
      
        return (
          <button onClick={handleClick}>
            Greet
          </button>
        );
      }
      

    const root = ReactDOM.createRoot(app);
    root.render(<FeedbackForm />);
}