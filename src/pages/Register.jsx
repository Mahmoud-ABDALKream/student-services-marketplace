import { Link } from "react-router-dom";
import { supabase } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

const fields = [
  { name: "name", label: "Full name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "text", placeholder: "01XXXXXXXXX" },
  { name: "password", label: "Password", type: "password" },
  { name: "confirm", label: "Confirm password", type: "password" },
];

// create the account in Supabase Auth (saved in the database)
async function register(v) {
  const { data, error } = await supabase.auth.signUp({
    email: v.email,
    password: v.password,
    options: { data: { name: v.name, phone: v.phone } },
  });

  if (error) return error;

  // supabase returns no identities when the email is already used
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    return { message: "This email is already registered. Please login." };
  }

  // no session means the email must be confirmed first
  if (!data.session) {
    return "Account created. We sent a confirmation link to your email. Open it and then login.";
  }

  return null;
}

function Register() {
  return (
    <>
      <PageTitle title="Create an Account" />
      <section>
        <div className="container">
          <Form fields={fields} button="Sign Up" success="Your account was created successfully." onSubmit={register} />
          <p className="small form-note">Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </section>
    </>
  );
}

export default Register;
