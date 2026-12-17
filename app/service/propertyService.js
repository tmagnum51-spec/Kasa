export async function getProperties(token) {
  try {
    const response = await fetch(`http://localhost:3001/api/properties`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      method: "GET",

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

export async function fetchAllProperties() {
  try {
    const response = await fetch(`http://localhost:3001/api/properties`);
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