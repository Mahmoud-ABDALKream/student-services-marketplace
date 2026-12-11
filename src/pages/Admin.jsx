import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";

function Admin({ user, isAdmin }) {
  const [tab, setTab] = useState("services");
  const [data, setData] = useState({ services: [], requests: [], messages: [], profiles: [] });
  const [error, setError] = useState("");

  // load everything from the database
  async function loadAll() {
    const results = await Promise.all([
      supabase.from("services").select("*").order("id", { ascending: false }),
      supabase.from("requests").select("*, services(name)").order("id", { ascending: false }),
      supabase.from("messages").select("*").order("id", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    ]);

    const firstError = results.find((r) => r.error);
    setError(firstError ? firstError.error.message : "");

    setData({
      services: results[0].data || [],
      requests: results[1].data || [],
      messages: results[2].data || [],
      profiles: results[3].data || [],
    });
  }

  useEffect(() => {
    if (isAdmin) loadAll();
  }, [isAdmin]);

  async function approve(id) {
    const { error } = await supabase.from("services").update({ approved: true }).eq("id", id);
    if (error) setError(error.message);
    loadAll();
  }

  async function remove(table, id) {
    if (!window.confirm("Delete this item?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) setError(error.message);
    loadAll();
  }

  function formatDate(date) {
    return new Date(date).toLocaleDateString();
  }

  // checking who is logged in
  if (user === undefined || (user && isAdmin === null)) {
    return <section><div className="container center"><p>Loading...</p></div></section>;
  }

  if (!user) {
    return (
      <>
        <PageTitle title="Admin" />
        <section>
          <div className="container center">
            <p>Please <Link to="/login">login</Link> with the admin account.</p>
          </div>
        </section>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <PageTitle title="Admin" />
        <section>
          <div className="container center">
            <p>This account is not an admin.</p>
          </div>
        </section>
      </>
    );
  }

  const pending = data.services.filter((s) => !s.approved).length;

  return (
    <>
      <PageTitle title="Admin Dashboard" text={"Logged in as " + user.email} />
      <section>
        <div className="container">
          <div className="stats admin-stats">
            <div className="stat"><b>{data.services.length}</b>Services</div>
            <div className="stat"><b>{pending}</b>Waiting for approval</div>
            <div className="stat"><b>{data.requests.length}</b>Requests</div>
            <div className="stat"><b>{data.messages.length}</b>Messages</div>
            <div className="stat"><b>{data.profiles.length}</b>Users</div>
          </div>

          <div className="tabs">
            <button className={tab === "services" ? "tab active" : "tab"} onClick={() => setTab("services")}>Services</button>
            <button className={tab === "requests" ? "tab active" : "tab"} onClick={() => setTab("requests")}>Requests</button>
            <button className={tab === "messages" ? "tab active" : "tab"} onClick={() => setTab("messages")}>Messages</button>
            <button className={tab === "users" ? "tab active" : "tab"} onClick={() => setTab("users")}>Users</button>
            <button className="tab" onClick={loadAll}>Refresh</button>
          </div>

          {error && <p className="error">{error}</p>}

          <div className="table-wrap">
            {tab === "services" && (
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Provider</th>
                    <th>Phone</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.services.map((s) => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.name}</td>
                      <td>{s.category}</td>
                      <td>{s.price}</td>
                      <td>{s.provider}</td>
                      <td>{s.phone}</td>
                      <td>
                        {s.approved ? <span className="tag">Approved</span> : <span className="tag pending">Pending</span>}
                      </td>
                      <td>
                        {!s.approved && <button className="small-btn" onClick={() => approve(s.id)}>Approve</button>}
                        <button className="small-btn red" onClick={() => remove("services", s.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "requests" && (
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Date</th><th>Name</th><th>Email</th><th>Phone</th>
                    <th>Service</th><th>Details</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.requests.map((r) => (
                    <tr key={r.id}>
                      <td>{r.id}</td>
                      <td>{formatDate(r.created_at)}</td>
                      <td>{r.name}</td>
                      <td>{r.email}</td>
                      <td>{r.phone}</td>
                      <td>{r.services ? r.services.name : "-"}</td>
                      <td>{r.details}</td>
                      <td><button className="small-btn red" onClick={() => remove("requests", r.id)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "messages" && (
              <table>
                <thead>
                  <tr><th>ID</th><th>Date</th><th>Name</th><th>Email</th><th>Message</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {data.messages.map((m) => (
                    <tr key={m.id}>
                      <td>{m.id}</td>
                      <td>{formatDate(m.created_at)}</td>
                      <td>{m.name}</td>
                      <td>{m.email}</td>
                      <td>{m.message}</td>
                      <td><button className="small-btn red" onClick={() => remove("messages", m.id)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "users" && (
              <table>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr>
                </thead>
                <tbody>
                  {data.profiles.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.email}</td>
                      <td>{p.phone}</td>
                      <td>{formatDate(p.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {data[tab === "users" ? "profiles" : tab].length === 0 && <p className="center small">Nothing here yet.</p>}
        </div>
      </section>
    </>
  );
}

export default Admin;
