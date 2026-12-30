import express, { Router } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { helloOwner } from "../controllers/helloOwner.js";
import { ownerAuth } from "../middlewares/ownerAuth.js";
import { ownerStates } from "../controllers/ownerStates.js";
import { ownerSites } from "../controllers/ownerSites.js";
import { ownerDownload } from "../controllers/ownerDownload.js";

export const ownerRoutes = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sitesDir = path.join(__dirname, "../../uploads/sites");

ownerRoutes.use(ownerAuth);
ownerRoutes.post(/^\/home$/, helloOwner);
ownerRoutes.get(/^\/states$/, ownerStates);

ownerRoutes.use("/sites", express.static(sitesDir));
ownerRoutes.get("/sites/meta/:filename", ownerSites);
ownerRoutes.get("/download/:folder/:filename", ownerDownload);
// ownerRoutes.get()