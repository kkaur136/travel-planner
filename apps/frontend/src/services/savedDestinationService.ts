import type { SavedDestination } from "../types/SavedDestination";

import {
  getSavedDestinations,
  createSavedDestination,
  deleteSavedDestination,
} from "../repositories/savedDestinationRepository";

export const savedDestinationService = {
  getAll: async (token: string): Promise<SavedDestination[]> => {
    return getSavedDestinations(token);
  },

  add: async (
    destination: Omit<SavedDestination, "id">,
    token: string
  ): Promise<void> => {
    if (!destination.name.trim()) {
      throw new Error("Please select a destination.");
    }

    if (!["1", "2", "3", "4", "5"].includes(destination.rating)) {
      throw new Error("Please select a valid rating.");
    }

    const savedDestinations = await getSavedDestinations(token);

    const alreadySaved = savedDestinations.some(
      (saved) =>
        saved.name.toLowerCase() === destination.name.toLowerCase()
    );

    if (alreadySaved) {
      throw new Error("This destination is already in your favourites.");
    }

    await createSavedDestination(destination, token);
  },

  remove: async (
    id: number,
    token: string
  ): Promise<boolean> => {
    return deleteSavedDestination(id, token);
  },
};