import { Link } from "react-router-dom";
import PageTitle from "../PageTitle.jsx";

function About() {
  return (
    <>
      <PageTitle title="About Us" />
      <section>
        <div className="container">
          <div className="details-box center-box">
            <p>Student Services Marketplace is a course project for Web Development I at Borg El Arab Technological University, Faculty of Industrial Technology and Energy, Information Technology Department.</p>
            <p>The idea is simple: many students have skills such as teaching, design or printing, and many other students need these services. The website puts them in one place.</p>
            <p>Course instructor: Dr. Ashraf Abdelaziz.</p>
            <br />
            <Link className="btn" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
