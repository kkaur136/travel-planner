import { Link } from "react-router-dom";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

import "./Navigation.css";

function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/destinations">Destinations</Link>

      <Show when="signed-in">
        <Link to="/saved-destinations">
          Saved Destinations
        </Link>
      </Show>

      <Link to="/activities">Activities</Link>

      <Show when="signed-out">
        <SignInButton mode="modal">
          <button>Login</button>
        </SignInButton>

        <SignUpButton mode="modal">
          <button>Register</button>
        </SignUpButton>
      </Show>

      <Show when="signed-in">
        <UserButton />
      </Show>
    </nav>
  );
}

export default Navigation;