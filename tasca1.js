renderApp();

function renderApp() {
    const app = document.getElementById('app');

    function Form() {
        let [firstName, setFristName] = React.useState();
        let [lastName, setLastName] = React.useState();

        function handleFirstNameChange(e) {
            setFristName(e.target.value);
        }

        function handleLastNameChange(e) {
            setLastName(e.target.value);
        }

        function handleReset() {
            setFristName('');
            setLastName('');
        }

        return (
            <form onSubmit={e => e.preventDefault()}>
                <input
                    placeholder="First name"
                    value={firstName}
                    onChange={handleFirstNameChange}
                />
                <input
                    placeholder="Last name"
                    value={lastName}
                    onChange={handleLastNameChange}
                />
                <h1>Hi, {firstName} {lastName}</h1>
                <button onClick={handleReset}>Reset</button>
            </form>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<Form />);
}