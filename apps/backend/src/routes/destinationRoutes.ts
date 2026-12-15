import { Router } from "express";
import * as destinationController from "../controllers/destinationController";
import { requireUser } from "../middleware/authMiddleware";
import {
  validateDestination,
  validateDestinationId,
} from "../validators/destinationValidator";

const router = Router();

// Require authentication for all destination routes
router.use(requireUser);

router.get(
  "/",
  destinationController.getAllDestinations
);

router.get(
  "/:id",
  validateDestinationId,
  destinationController.getDestinationById
);

router.post(
  "/",
  validateDestination,
  destinationController.createDestination
);

router.put(
  "/:id",
  validateDestinationId,
  validateDestination,
  destinationController.updateDestination
);

router.delete(
  "/:id",
  validateDestinationId,
  destinationController.deleteDestination
);

export default router;