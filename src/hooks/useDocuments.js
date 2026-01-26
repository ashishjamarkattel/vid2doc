// src/hooks/useDocuments.js
import { useState, useCallback, useEffect } from "react";
import { getAccessToken } from "../utils/getUserAcessToken";
import { API_BASE_URL } from '../lib/api';

export const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getAllDocuments = useCallback(async () => {
    const token = getAccessToken();
    console.log("Retrieved token:", token);

    if (!token) {
      console.warn("No token found, skipping document fetch");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${API_BASE_URL}/documents`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ JWT correctly applied
        },
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to fetch documents");
      }

      const data = await res.json();
      setDocuments(data); // ✅ REAL backend documents
      return data;

    } catch (err) {
      console.error("Fetch documents error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []); // ✅ NO user here anymore

  // ✅ Auto-fetch on mount
  useEffect(() => {
    getAllDocuments();
  }, [getAllDocuments]);

  return {
    documents,
    loading,
    error,
    refetch: getAllDocuments,
  };
};
