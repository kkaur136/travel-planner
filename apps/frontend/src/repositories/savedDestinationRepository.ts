import type { SavedDestination } from "../types/SavedDestination";

const API_URL = `${
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:3002"
}/api/saved-destinations`;

export async function getSavedDestinations(
  token: string
): Promise<SavedDestination[]> {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to retrieve saved destinations.");
  }

  return response.json();
}

export async function getSavedDestinationById(
  id: number,
  token: string
): Promise<SavedDestination | undefined> {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error("Failed to retrieve saved destination.");
  }

  return response.json();
}

export async function createSavedDestination(
  destination: Omit<SavedDestination, "id">,
  token: string
): Promise<SavedDestination> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(destination),
  });

  if (!response.ok) {
    throw new Error("Failed to save destination.");
  }

  return response.json();
}

export async function updateSavedDestination(
  id: number,
  updatedData: Partial<Omit<SavedDestination, "id">>,
  token: string
): Promise<SavedDestination | undefined> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updatedData),
  });

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error("Failed to update saved destination.");
  }

  return response.json();
}

export async function deleteSavedDestination(
  id: number,
  token: string
): Promise<boolean> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return false;
  }

  if (!response.ok) {
    throw new Error("Failed to delete saved destination.");
  }

  return true;
}