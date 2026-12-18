import { Routes, Route } from "react-router-dom";
import { Show, SignInButton } from "@clerk/react";
import "./App.css";

import Layout from "./Components/layout/Layout";
import Destinations from "./Components/destinations/destinations";
import Activities from "./Components/Activities/Activities";
import SavedDestinations from "./Components/saved-destinations/SavedDestinations";

import { SharedCountProvider } from "./context/SharedCountContext";

function App() {
  return (
    <SharedCountProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={<p>Welcome to Travel Planner!</p>}
          />

          <Route
            path="destinations"
            element={<Destinations />}
          />

          <Route
            path="activities"
            element={<Activities />}
          />

          <Route
            path="saved-destinations"
            element={
              <>
                <Show when="signed-in">
                  <SavedDestinations />
                </Show>

                <Show when="signed-out">
                  <section>
                    <h2>Saved Destinations</h2>

                    <p>
                      Please log in to access your personal
                      saved destinations.
                    </p>

                    <SignInButton mode="modal">
                      <button>Login</button>
                    </SignInButton>
                  </section>
                </Show>
              </>
            }
          />
        </Route>
      </Routes>
    </SharedCountProvider>
  );
}

export default App;