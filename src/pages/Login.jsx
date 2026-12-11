import { Link } from "react-router-dom";
import { supabase } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

const fields = [
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
];

async function login(v) {
  const { error } = await supabase.auth.signInWithPassword({
    email: v.email,
    password: v.password,
  });
  return error;
}

function Login({ user }) {
  return (
    <>
      <PageTitle title="Login" text={user ? "You are logged in as " + user.email : ""} />
      <section>
        <div className="container">
          <Form fields={fields} button="Login" success="Login successful. Welcome back!" onSubmit={login} />
          <p className="small form-note">No account? <Link to="/register">Sign up here</Link></p>
        </div>
      </section>
    </>
  );
}

export default Login;
