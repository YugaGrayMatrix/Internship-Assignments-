import express, { Router } from "express";
import { helloUser } from "../controllers/helloUser.js";
import { helloAdmin } from "../controllers/helloAdmin.js";

export const allRoutes = express.Router();

allRoutes.get(/^\/greeting$/, helloUser);
allRoutes.get("/greeting/:name", helloAdmin);
