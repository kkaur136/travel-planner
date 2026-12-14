import { clerkMiddleware } from "@clerk/express";
import express from "express";
import cors from "cors";
import savedDestinationRoutes from "./routes/savedDestinationRoutes";
import destinationRoutes from "./routes/destinationRoutes";
import activityRoutes from "./routes/activityRoutes";

const app = express();

// Enable CORS for the React front end
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse incoming JSON requests
app.use(express.json());

app.use(clerkMiddleware());

// Test route
app.get("/", (_req, res) => {
  res.send("Travel Planner Backend is running!");
});

// Saved Destinations API routes
app.use("/api/saved-destinations", savedDestinationRoutes);

// Destination API routes
app.use("/api/destinations", destinationRoutes);
app.use("/api/activities", activityRoutes);

export default app;
