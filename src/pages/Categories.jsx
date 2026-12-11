import { Link } from "react-router-dom";
import { useServices, categories } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";

function Categories() {
  const { services } = useServices();

  return (
    <>
      <PageTitle title="Categories" text="Pick a category to see the services inside it." />
      <section>
        <div className="container">
          <div className="grid" id="catList">
            {categories.map((c) => {
              const count = services.filter((s) => s.category === c).length;
              return (
                <div className="card" key={c}>
                  <h3>{c}</h3>
                  <p>{count} {count === 1 ? "service" : "services"}</p>
                  <Link className="btn" to={"/services?category=" + c}>Browse</Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Categories;
