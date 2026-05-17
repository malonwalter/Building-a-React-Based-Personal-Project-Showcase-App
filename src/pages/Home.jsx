import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="tag"> Premium Coffee Experience</p>

          <h1>
            Welcome To <br />
            <span>Mahlon Coffee Shop</span>
          </h1>

          <p className="hero-text">
            Discover rich aromas, handcrafted blends, and freshly brewed
            coffee made for true coffee lovers.
          </p>

          <div className="hero-buttons">
            <Link to="/shop">
              <button className="primary-btn">Shop Coffee</button>
            </Link>

            <Link to="/admin">
              <button className="secondary-btn">
                Admin Dashboard
              </button>
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop"
            alt="Coffee"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <h3>Premium Beans</h3>
          <p>Sourced from the finest coffee farms worldwide.</p>
        </div>

        <div className="feature-card">
          <h3>Freshly Brewed</h3>
          <p>Every cup prepared with care and perfection.</p>
        </div>

        <div className="feature-card">
          <h3>Quality Guaranteed</h3>
          <p>Delivering the best coffee experience every day.</p>
        </div>
      </section>
    </div>
  );
}