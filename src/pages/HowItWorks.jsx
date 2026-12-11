import { Link } from "react-router-dom";
import PageTitle from "../PageTitle.jsx";

function HowItWorks() {
  return (
    <>
      <PageTitle title="How It Works" text="Three easy steps to get what you need." />
      <section>
        <div className="container">
          <div className="grid">
            <div className="card">
              <span className="step-number">1</span>
              <h3>Search</h3>
              <p>Go to the services page and search by name or category.</p>
              <Link to="/services">Go to services</Link>
            </div>
            <div className="card">
              <span className="step-number">2</span>
              <h3>Check the details</h3>
              <p>Read the description, the price and the contact information of the student.</p>
            </div>
            <div className="card">
              <span className="step-number">3</span>
              <h3>Send a request</h3>
              <p>Fill in the request form and the provider will contact you.</p>
              <Link to="/request">Send a request</Link>
            </div>
          </div>

          <br />
          <h2>Want to offer a service?</h2>
          <p className="center">Create an account, then fill in the offer form. <Link to="/register">Sign up</Link> or <Link to="/offer-service">offer a service</Link>.</p>
        </div>
      </section>
    </>
  );
}

export default HowItWorks;
