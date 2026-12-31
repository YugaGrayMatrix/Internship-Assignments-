import express, { Router } from "express";
import { helloOwner } from "../controllers/helloOwner.js";
import { ownerAuth } from "../middlewares/ownerAuth.js";
import { ownerStats } from "../controllers/ownerStats.js";


export const ownerRoutes = express.Router();

ownerRoutes.use(ownerAuth);
ownerRoutes.post(/^\/home$/, helloOwner);
ownerRoutes.get(/^\/stats$/, ownerStats);