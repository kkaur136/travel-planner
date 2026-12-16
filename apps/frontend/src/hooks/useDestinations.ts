import { useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import type { Destination } from "../types/Destination";

import {
    getDestinations,
    addNewDestination,
    removeDestination,
    editDestination
} from "../services/destinationService";

export function useDestinations() {
    const { isLoaded, isSignedIn, getToken, userId } = useAuth();

    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [city, setCity] = useState<string>("");
    const [country, setCountry] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        let cancelled = false;

        setDestinations([]);
        setCity("");
        setCountry("");
        setEditingId(null);
        setError("");

        if (!isLoaded) {
            setLoading(true);
            return;
        }

        if (!isSignedIn) {
            setLoading(false);
            return;
        }

        setLoading(true);

        const loadDestinations = async () => {
            try {
                const token = await getToken();

                if (!token) {
                    throw new Error("Authentication required.");
                }

                const data = await getDestinations(token);

                if (!cancelled) {
                    setDestinations(data);
                }
            } catch (error) {
                if (!cancelled && error instanceof Error) {
                    setError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadDestinations();

        return () => {
            cancelled = true;
        };
    }, [isLoaded, isSignedIn, userId, getToken]);

    const handleStartEdit = (destination: Destination) => {
        setEditingId(destination.id);
        setCity(destination.city);
        setCountry(destination.country);
        setError("");
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setCity("");
        setCountry("");
        setError("");
    };

    const handleAddDestination = async () => {
        try {
            const token = await getToken();

            if (!isSignedIn || !token) {
                throw new Error("Please sign in first.");
            }

            if (editingId !== null) {
                const updatedDestination = await editDestination(
                    editingId,
                    city,
                    country,
                    token
                );

                if (!updatedDestination) {
                    setError("Destination not found.");
                    return;
                }

                setDestinations(previous =>
                    previous.map(destination =>
                        destination.id === editingId
                            ? updatedDestination
                            : destination
                    )
                );
            } else {
                const newDestination = await addNewDestination(
                    city,
                    country,
                    token
                );

                setDestinations(previous => [
                    ...previous,
                    newDestination
                ]);
            }

            handleCancelEdit();

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
    };

    const handleRemoveDestination = async (id: number) => {
        try {
            const token = await getToken();

            if (!isSignedIn || !token) {
                throw new Error("Please sign in first.");
            }

            const deleted = await removeDestination(id, token);

            if (deleted) {
                setDestinations(previous =>
                    previous.filter(destination => destination.id !== id)
                );

                if (editingId === id) {
                    handleCancelEdit();
                }

                setError("");
            } else {
                setError("Destination not found.");
            }
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
    };

    return {
        destinations,
        setDestinations,
        city,
        setCity,
        country,
        setCountry,
        error,
        setError,
        loading,
        editingId,
        isLoaded,
        isSignedIn,
        handleStartEdit,
        handleCancelEdit,
        handleAddDestination,
        handleRemoveDestination
    };
}