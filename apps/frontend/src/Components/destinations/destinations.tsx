import type { FormEvent } from "react";
import { useAuth, SignInButton } from "@clerk/react";
import "./destinations.css";
import DestinationForm from "./DestinationForm";
import { useDestinations } from "../../hooks/useDestinations";
import { useDestinationValidation } from "../../hooks/useDestinationValidation";
import { useSharedCount } from "../../context/SharedCountContext";

function Destinations() {
    const { isLoaded, isSignedIn, userId, sessionId } = useAuth();

    if (!isLoaded) {
        return (
            <section className="destinations">
                <p>Loading...</p>
            </section>
        );
    }

    if (!isSignedIn || !userId) {
        return (
            <section className="destinations">
                <h2>My Destinations</h2>
                <p>Please sign in to view and manage your destinations.</p>

                <SignInButton mode="modal">
                    <button type="button">Sign In</button>
                </SignInButton>
            </section>
        );
    }

    return (
        <AuthenticatedDestinations
            key={`${userId}:${sessionId}`}
        />
    );
}

function AuthenticatedDestinations() {
    const { sharedCount, setSharedCount } = useSharedCount();

    const {
        destinations,
        city,
        setCity,
        country,
        setCountry,
        error,
        loading,
        editingId,
        handleStartEdit,
        handleCancelEdit,
        handleAddDestination,
        handleRemoveDestination
    } = useDestinations();

    const { checkDestination } = useDestinationValidation();

    function addDestination(event: FormEvent) {
        event.preventDefault();

        if (!checkDestination(city, country)) {
            return;
        }

        handleAddDestination();
    }

    return (
        <section className="destinations">
            <h2>My Destinations</h2>
            <p>Plan and manage your personal travel destinations.</p>

            <div>
                <p>Shared Count: {sharedCount}</p>

                <button
                    type="button"
                    onClick={() =>
                        setSharedCount(previous => previous + 1)
                    }
                >
                    Increase Shared Count
                </button>
            </div>

            <DestinationForm
                city={city}
                country={country}
                setCity={setCity}
                setCountry={setCountry}
                addDestination={addDestination}
                error={error}
                isEditing={editingId !== null}
                cancelEdit={handleCancelEdit}
            />

            {loading && <p>Loading destinations...</p>}

            {!loading && destinations.length === 0 && !error && (
                <p>No destinations found. Add a destination to get started.</p>
            )}

            <ul>
                {destinations.map(destination => (
                    <li key={destination.id}>
                        <h3>{destination.city}</h3>
                        <p>{destination.country}</p>

                        <button
                            type="button"
                            onClick={() => handleStartEdit(destination)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                handleRemoveDestination(destination.id)
                            }
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Destinations;