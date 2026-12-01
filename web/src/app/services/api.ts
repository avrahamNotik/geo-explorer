const API_BASE_URL = "http://localhost:3000/api";

export async function getApiStatus() {
  const response = await fetch(API_BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to connect to API");
  }

  return response.json();
}
