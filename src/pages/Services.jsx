import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useServices, categories } from "../supabase.js";
import ServiceCard from "../ServiceCard.jsx";
import PageTitle from "../PageTitle.jsx";

function Services() {
  const { services, loading, error } = useServices();
  const [params] = useSearchParams();

  // the start values can come from the home page or the categories page
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "all");

  const shown = services.filter((s) => {
    const text = search.toLowerCase();
    const matchText = s.name.toLowerCase().includes(text) || s.category.toLowerCase().includes(text);
    const matchCategory = category === "all" || s.category === category;
    return matchText && matchCategory;
  });

  return (
    <>
      <PageTitle title="Services" text="Search by service name or choose a category." />
      <section>
        <div className="container">
          <div className="search-bar">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or category..."
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && <p className="small" id="count">{shown.length} service(s) found</p>}

          <div className="grid">
            {shown.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
