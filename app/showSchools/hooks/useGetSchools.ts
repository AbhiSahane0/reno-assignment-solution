import { useEffect, useState } from "react";
import axiosClient from "@/lib/axiosClient";

export default function useGetSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await axiosClient.get("/schools?select=*");
        setSchools(res.data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(String(err));
        }
      } finally {
        setLoading(false);
      }
    }

    fetchSchools();
  }, []);

  return { schools, loading, error };
}
