import './App.css'

const YEAR = new Date().getFullYear()

function App() {
  return (
    <>
      <header className="site-header">
        <a href="/" className="site-logo">
          <img src="/logo.png" alt="fiko" width="1259" height="469" />
        </a>
      </header>

      <main className="site-main"></main>

      <footer className="site-footer">
        <nav>
          <a href="/privacy-policy/">Privacy Policy</a>
        </nav>
        <small>&copy; {YEAR} FIKO</small>
      </footer>
    </>
  )
}

export default App
