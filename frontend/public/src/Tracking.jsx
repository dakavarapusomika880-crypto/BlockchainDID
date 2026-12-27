
import './Tracking.css'

function Tracking() {
  return (
    <div className="tracking">
      <h1>Product Tracking</h1>
      <p>Enter your product ID to track its journey.</p>

      <div className="track-box">
        <input
          type="text"
          placeholder="Enter Product ID"
        />
        <button>Track Product</button>
      </div>

      <div className="product-info">
        <h2>Product Journey</h2>
        <p>Manufacturing → Warehouse → Distribution → Delivery</p>

        <div className="location">
          <h3>Current Location</h3>
          <p>Location tracking will appear here.</p>
          <span>Status: In Transit</span>
        </div>
      </div>
    </div>
  )
}

export default Tracking
