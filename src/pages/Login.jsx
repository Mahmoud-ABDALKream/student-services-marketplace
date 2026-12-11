import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

const fields = [
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
];

function Login({ user }) {
  const navigate = useNavigate();

  async function login(v) {
    const { error } = await supabase.auth.signInWithPassword({
      email: v.email,
      password: v.password,
    });

    if (error) {
      if (error.message === "Invalid login credentials") {
        return { message: "Wrong email or password." };
      }
      if (error.message === "Email not confirmed") {
        return { message: "Please confirm your email first. Check your inbox." };
      }
      return error;
    }

    // go to the home page after login
    setTimeout(() => navigate("/"), 1200);
    return null;
  }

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
