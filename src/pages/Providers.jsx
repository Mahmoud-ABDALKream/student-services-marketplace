import { Link } from "react-router-dom";
import PageTitle from "../PageTitle.jsx";

const providers = [
  { name: "Ahmed Samir", info: "Information Technology - Level 2", skill: "Math tutoring", category: "Tutoring" },
  { name: "Mona Hassan", info: "Information Technology - Level 3", skill: "English practice and CV writing", category: "Writing" },
  { name: "Omar Khaled", info: "Industrial Technology - Level 2", skill: "Logo design", category: "Graphic Design" },
  { name: "Sara Adel", info: "Information Technology - Level 2", skill: "Social media post design", category: "Graphic Design" },
  { name: "Youssef Ali", info: "Energy Department - Level 3", skill: "Document and poster printing", category: "Printing" },
  { name: "Nada Mahmoud", info: "Information Technology - Level 3", skill: "HTML and CSS help", category: "Programming" },
];

function Providers() {
  return (
    <>
      <PageTitle title="Student Providers" text="Meet some of the students who offer services." />
      <section>
        <div className="container">
          <div className="grid">
            {providers.map((p) => (
              <div className="card" key={p.name}>
                <div className="avatar">{p.name.charAt(0)}</div>
                <h3>{p.name}</h3>
                <p className="small">{p.info}</p>
                <p>{p.skill}</p>
                <Link to={"/services?category=" + p.category}>See services</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Providers;
