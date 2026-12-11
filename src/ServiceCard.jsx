import { Link } from "react-router-dom";

function ServiceCard({ service }) {
  return (
    <div className="card">
      <span className="tag">{service.category}</span>
      <h3>{service.name}</h3>
      <p>{service.description.slice(0, 80)}...</p>
      <div className="card-bottom">
        <p className="price">{service.price}</p>
        <p className="small">By {service.provider}</p>
      </div>
      <Link className="btn" to={"/service/" + service.id}>View Details</Link>
    </div>
  );
}

export default ServiceCard;
