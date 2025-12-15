import express from "express";
import {
    createVoter,
    getVoters
} from "../controllers/voterController.js";

const router = express.Router();

router.post("/", createVoter);
router.get("/:electionId", getVoters);

export default router;
