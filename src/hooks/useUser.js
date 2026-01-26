import { useEffect, useState } from "react";
import {getAccessToken} from "../utils/getUserAcessToken";
import { API_BASE_URL } from '../lib/api';

export default function useUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAccessToken();
    console.log("Retrieved token:", token);
    if (!token) {
      setLoading(false);
      return;
    }
    console.log("URL:", `${API_BASE_URL}/auth/me`);
    fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => {
        console.log("Fetched user data:", data);
        setUser(data);
      })
      .catch(err => {
        console.error("Error fetching user:", err);
      })
      .finally(() => setLoading(false));

  }, []);

  return { user, loading };
}
