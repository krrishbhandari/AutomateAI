import express from "express"
import protect from "../middleware/protect.js"
import { createAgent, deleteAgent, getAgentById, getAgents, updateAgent } from "../controllers/agent.controller.js";

const agentRouter = express.Router()

agentRouter.use(protect);

agentRouter.post("/", createAgent);
agentRouter.get("/", getAgents);
agentRouter.get("/:id", getAgentById);
agentRouter.put("/:id", updateAgent);
agentRouter.delete("/:id", deleteAgent);

export default agentRouter;