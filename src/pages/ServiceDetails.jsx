import { Link, useParams } from "react-router-dom";
import { useServices } from "../supabase.js";

function ServiceDetails() {
  const { id } = useParams();
  const { services, loading, error } = useServices();
  const service = services.find((s) => s.id == id);

  return (
    <section>
      <div className="container narrow">
        <p className="center"><Link to="/services">&larr; Back to services</Link></p>
        <br />

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && !service && <p>Service not found.</p>}

        {service && (
          <div className="details-layout">
            <div className="details-box">
              <span className="tag">{service.category}</span>
              <h1>{service.name}</h1>
              <p>{service.description}</p>
              <p className="price">Price: {service.price}</p>
              <Link className="btn" to={"/request?id=" + service.id}>Request this service</Link>
            </div>

            <div className="contact-box">
              <h3>Contact Information</h3>
              <div className="avatar">{service.provider.charAt(0)}</div>
              <br />
              <p><b>{service.provider}</b></p>
              <p>Phone: {service.phone}</p>
              <p>Email: {service.email}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServiceDetails;
