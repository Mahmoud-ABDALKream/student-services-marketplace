import { supabase, categories } from "../supabase.js";
import PageTitle from "../PageTitle.jsx";
import Form from "../Form.jsx";

const fields = [
  { name: "name", label: "Your name", type: "text" },
  { name: "title", label: "Service name", type: "text" },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: categories.map((c) => ({ value: c, label: c })),
  },
  { name: "price", label: "Price (EGP)", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "text", placeholder: "01XXXXXXXXX" },
  { name: "description", label: "Description", type: "textarea" },
];

// the new service is saved as not approved until the admin accepts it
async function offerService(v) {
  const { error } = await supabase.from("services").insert({
    name: v.title,
    category: v.category,
    price: v.price + " EGP",
    provider: v.name,
    phone: v.phone,
    email: v.email,
    description: v.description,
    approved: false,
  });
  return error;
}

function OfferService() {
  return (
    <>
      <PageTitle title="Offer a Service" text="Add your own service so other students can find you." />
      <section>
        <div className="container">
          <Form
            fields={fields}
            button="Submit Service"
            success="Your service was submitted successfully. It will appear after review."
            onSubmit={offerService}
          />
        </div>
      </section>
    </>
  );
}

export default OfferService;
