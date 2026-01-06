// hooks/useDocument.js or similar
import { useEffect, useState } from "react";
import { getAccessToken } from "../utils/getUserAcessToken";

export const useDocument = (documentId) => {  // ← must start with "use"
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);  // better default
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!documentId) {
      setDocument(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchDocument = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = getAccessToken();

        if (!token) {
          throw new Error("No access token found");
        }

        const res = await fetch(`http://localhost:8000/documents/${documentId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `HTTP ${res.status}`);
        }

        const data = await res.json();
        setDocument(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();

    return () => controller.abort();
  }, [documentId]); // ← re-runs when documentId changes

  return { document, loading, error };
};