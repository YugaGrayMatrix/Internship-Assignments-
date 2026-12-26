import express, { Router } from "express";
import { helloUser } from "../controllers/helloUser.js";
import { helloAdmin } from "../controllers/helloAdmin.js";
import { helloOwner } from "../controllers/helloOwner.js";
import { ownerAuth } from "../middlewares/ownerAuth.js";

export const allRoutes = express.Router();

allRoutes.get(/^\/greeting$/, helloUser);
allRoutes.get("/greeting/:name", helloAdmin);
allRoutes.post(/^\/owner$/, ownerAuth, helloOwner);