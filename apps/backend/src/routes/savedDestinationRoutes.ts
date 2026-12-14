import { Router } from "express";
import { getAuth } from "@clerk/express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/savedDestinationController";

const router = Router();

// Require an authenticated user
router.use((req, res, next) => {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({
      message: "Authentication required.",
    });
    return;
  }

  next();
});

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;