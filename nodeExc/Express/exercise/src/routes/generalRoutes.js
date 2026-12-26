import express, { Router } from "express";
import { helloUser } from "../controllers/helloUser.js";
import { helloAdmin } from "../controllers/helloAdmin.js";


export const generalRoutes = express.Router();

generalRoutes.get(/^\/greeting$/, helloUser);
generalRoutes.get("/greeting/:name", helloAdmin);