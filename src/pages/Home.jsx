import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useServices, categories } from "../supabase.js";
import ServiceCard from "../ServiceCard.jsx";

function Home() {
  const { services, loading, error } = useServices();
  const [text, setText] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate("/services?search=" + encodeURIComponent(text));
  }

  return (
    <>
      <div className="hero">
        <div className="container">
          <h1>Student Services Marketplace</h1>
          <p>Find tutoring, graphic design, printing and more, all offered by students of Borg El Arab Technological University.</p>

          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What do you need? e.g. tutoring, logo, printing"
            />
            <button className="btn lime" type="submit">Search</button>
          </form>

          <Link className="btn outline" to="/services">Browse Services</Link>
          <Link className="btn outline" to="/offer-service">Offer a Service</Link>
        </div>
      </div>

      <div className="container">
        <div className="stats">
          <div className="stat"><b>{services.length}</b>Services</div>
          <div className="stat"><b>{categories.length}</b>Categories</div>
          <div className="stat"><b>6</b>Student Providers</div>
          <div className="stat"><b>Free</b>To Join</div>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Latest Services</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          <div className="grid">
            {services.slice(0, 3).map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>Categories</h2>
          <div className="grid" id="catList">
            {categories.map((c) => (
              <div className="card" key={c}>
                <h3>{c}</h3>
                <Link className="btn" to={"/services?category=" + c}>Browse</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
