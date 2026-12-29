import express from "express";
import multer from "multer";
import { uploadStates } from "../controllers/uploadStates.js";
import { uploadSites } from "../controllers/uploadSites.js"

export const adminRoutes = express.Router();

const storage = multer.diskStorage({
    destination:function(req, file, cb){
        cb(null, "uploads/")
    },
    filename: function(req, file, cb){
        // cb(null, `${Date.now()}` + "-" + `${filename.fieldname}` )
        cb(null, `${Date.now()}-${file.fieldname}-${file.originalname}`) 
    }
})
const upload = multer({ dest: "uploads/"});
const post = multer({ storage });

adminRoutes.post("/upload/states", upload.single("states") , uploadStates);
adminRoutes.post("/upload/sites", post.array("siteProgress", 5), uploadSites);
