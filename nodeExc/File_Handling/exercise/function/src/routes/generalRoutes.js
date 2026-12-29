import express, { Router } from "express";
import { helloUser } from "../controllers/helloUser.js";
import { helloAdmin } from "../controllers/helloAdmin.js";
import { validateParams } from "../middlewares/validateParams.js";
import { greetingParamsSchema } from "../validator/greetingParamsSchema.js";
import { uploadFile } from "../controllers/uploadFile.js";
import multer from "multer";


export const generalRoutes = express.Router();
const  upload = multer({ dest:"uploads/"});

generalRoutes.get("/", helloUser);
generalRoutes.post("/greeting/upload", upload.single("profileImage") , uploadFile);
generalRoutes.get("/greeting/:name", validateParams(greetingParamsSchema), helloAdmin);