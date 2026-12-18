import { Router } from "express";
import { requireUser } from "../middleware/authMiddleware";
import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/savedDestinationController";

const router = Router();

router.use(requireUser);

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);

export default router;