import { createClient } from "@supabase/supabase-js";
import { useState, useEffect } from "react";

// the url and key come from the .env file
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);

export const categories = ["Tutoring", "Graphic Design", "Printing", "Programming", "Writing"];

// get all approved services from the database
export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase
      .from("services")
      .select("*")
      .order("id")
      .then(({ data, error }) => {
        if (error) {
          setError("Could not load services: " + error.message);
        } else {
          setServices(data);
        }
        setLoading(false);
      });
  }, []);

  return { services, loading, error };
}
