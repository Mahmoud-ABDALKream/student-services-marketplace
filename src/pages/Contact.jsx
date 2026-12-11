import { supabase } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "message", label: "Message", type: "textarea" },
];

async function sendMessage(v) {
  const { error } = await supabase.from("messages").insert({
    name: v.name,
    email: v.email,
    message: v.message,
  });
  return error;
}

function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" text="Email: support@studentmarket.edu" />
      <section>
        <div className="container">
          <Form fields={fields} button="Send Message" success="Thank you. Your message was sent." onSubmit={sendMessage} />
        </div>
      </section>
    </>
  );
}

export default Contact;
