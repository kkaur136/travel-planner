import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@clerk/react";
import type { SavedDestination } from "../types/SavedDestination";
import { savedDestinationService } from "../services/savedDestinationService";

export function useSavedDestinationList() {
  const { getToken, isSignedIn, userId } = useAuth();

  const [savedDestinations, setSavedDestinations] = useState<
    SavedDestination[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshSavedDestinations = useCallback(async () => {
    if (!isSignedIn) {
      setSavedDestinations([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = await getToken();

      if (!token) {
        throw new Error("Authentication required.");
      }

      const destinations =
        await savedDestinationService.getAll(token);

      setSavedDestinations(destinations);
    } catch (error) {
      setSavedDestinations([]);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to retrieve saved destinations."
      );
    } finally {
      setLoading(false);
    }
  }, [getToken, isSignedIn, userId]);

  useEffect(() => {
    setSavedDestinations([]);
    void refreshSavedDestinations();
  }, [refreshSavedDestinations]);

  return {
    savedDestinations,
    refreshSavedDestinations,
    loading,
    error,
  };
}