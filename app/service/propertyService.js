import { API_URL } from "./api";


  export async function getPropertyById(propertyId, token) {

    if (!propertyId) return null;
    
    const headers = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    try {

      const response = await fetch(`${API_URL}/api/properties/${propertyId}`, {
        
        headers,
        cache: "no-store",
        method: "GET",

      });
      if (!response.ok) {
        throw new Error(`erreur de récupération de la propriété: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("erreur de récupération des propriétés:", error);
      throw error;
    }
  }

export async function fetchAllProperties() {
  try {
    const response = await fetch(`${API_URL}/api/properties`, {
      next: { revalidate: 60 }, // revalide toutes les 60s
    });
    if (!response.ok) {
      throw new Error(`erreur de récupération des propriétés: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("erreur de récupération des propriétés:", error);
    throw error;
  }
}