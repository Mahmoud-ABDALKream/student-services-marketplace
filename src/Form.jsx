import { useState } from "react";

// check one field, returns an error message or empty text
function checkField(field, value, values) {
  value = value.trim();
  if (value === "") return "This field is required";
  if (field.type === "email" && !value.includes("@")) return "Enter a valid email";
  if (field.name === "phone" && !/^01[0-9]{9}$/.test(value)) return "Phone must be 11 digits and start with 01";
  if (field.type === "password" && value.length < 6) return "Password must be at least 6 characters";
  if (field.name === "confirm" && value !== values.password) return "Passwords do not match";
  return "";
}

// one form used by all pages
// fields: list of inputs, onSubmit: function that saves the data (returns an error or null)
function Form({ fields, button, success, onSubmit, initial = {} }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState("");
  const [serverError, setServerError] = useState("");

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setDone("");
    setServerError("");

    const newErrors = {};
    fields.forEach((f) => {
      const msg = checkField(f, values[f.name] || "", values);
      if (msg !== "") newErrors[f.name] = msg;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const result = await onSubmit(values);
    if (result && result.message) {
      setServerError(result.message);
    } else {
      setValues({});
      // onSubmit can return its own success text
      setDone(typeof result === "string" ? result : success);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>

            {f.type === "textarea" && (
              <textarea id={f.name} name={f.name} rows="4" value={values[f.name] || ""} onChange={handleChange} />
            )}

            {f.type === "select" && (
              <select id={f.name} name={f.name} value={values[f.name] || ""} onChange={handleChange}>
                <option value="">-- Choose --</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            )}

            {f.type !== "textarea" && f.type !== "select" && (
              <input
                id={f.name}
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                value={values[f.name] || ""}
                onChange={handleChange}
              />
            )}

            <span className="error">{errors[f.name]}</span>
          </div>
        ))}

        <button className="btn" type="submit">{button}</button>
      </form>

      {done && <div className="success">{done}</div>}
      {serverError && <div className="success fail">Error: {serverError}</div>}
    </>
  );
}

export default Form;
