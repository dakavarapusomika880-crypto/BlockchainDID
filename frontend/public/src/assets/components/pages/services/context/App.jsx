
import './App.css'
import Tracking from './Tracking'

function App() {
  return (
    <div className="app">

      <nav>
        <h2>BlockTrack</h2>
        <div>
          <a href="#">Home</a>
          <a href="#tracking">Track Product</a>
          <a href="#features">About</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Blockchain Based Supply Chain Tracking</h1>
        <p>
          Track products, monitor their locations and
          verify product journeys securely using blockchain.
        </p>
        <a href="#tracking">
          <button>Track Your Product</button>
        </a>
      </section>

      <div id="tracking">
        <Tracking />
      </div>

      <section className="features" id="features">
        <h2>Our Features</h2>

        <div className="cards">
          <div className="card">
            <h3>Live Location Tracking</h3>
            <p>Monitor product movement and location.</p>
          </div>

          <div className="card">
            <h3>Blockchain Security</h3>
            <p>Secure product information and transactions.</p>
          </div>

          <div className="card">
            <h3>Product Verification</h3>
            <p>Verify product details and journey history.</p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default App
