import { useSearchParams } from "react-router-dom";
import { supabase, useServices } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

function Request() {
  const { services, loading } = useServices();
  const [params] = useSearchParams();

  const fields = [
    { name: "name", label: "Your name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phone", label: "Phone", type: "text", placeholder: "01XXXXXXXXX" },
    {
      name: "service",
      label: "Service",
      type: "select",
      options: services.map((s) => ({ value: s.id, label: s.name })),
    },
    { name: "details", label: "Details of your request", type: "textarea" },
  ];

  // save the request in the database
  async function sendRequest(v) {
    const { error } = await supabase.from("requests").insert({
      name: v.name,
      email: v.email,
      phone: v.phone,
      service_id: Number(v.service),
      details: v.details,
    });
    return error;
  }

  return (
    <>
      <PageTitle title="Request a Service" text="Fill in the form and the provider will contact you." />
      <section>
        <div className="container">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <Form
              fields={fields}
              button="Send Request"
              success="Your request was sent successfully. The provider will contact you soon."
              onSubmit={sendRequest}
              initial={{ service: params.get("id") || "" }}
            />
          )}
        </div>
      </section>
    </>
  );
}

export default Request;
