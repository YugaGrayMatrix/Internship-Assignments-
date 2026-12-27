import express, { Router } from "express";
import { helloUser } from "../controllers/helloUser.js";
import { helloAdmin } from "../controllers/helloAdmin.js";
import { validateParams } from "../middlewares/validateParams.js";
import { greetingParamsSchema } from "../validator/greetingParamsSchema.js";


export const generalRoutes = express.Router();

generalRoutes.get("/", helloUser);
generalRoutes.get("/greeting/:name", validateParams(greetingParamsSchema), helloAdmin);