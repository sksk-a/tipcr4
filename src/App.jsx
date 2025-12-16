import CountdownTimer from "./components/CountdownTimer.jsx";

export default function App() {
    return (
        <div className="page">
            <header className="header">
                <h1 className="title">Таймер</h1>
            </header>

            <main className="content">
                <CountdownTimer />
            </main>

            <footer className="footer">
            </footer>
        </div>
    );
}
