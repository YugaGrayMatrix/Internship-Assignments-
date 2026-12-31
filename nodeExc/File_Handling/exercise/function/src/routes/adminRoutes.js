import express from "express";
import multer from "multer";
import { uploadStats } from "../controllers/uploadStats.js";
import { uploadSites } from "../controllers/uploadSites.js"
import { saveToDisk } from "../middlewares/saveToDisk.js";

export const adminRoutes = express.Router();

const maxStatsFileSize = 1024 * 15//KB
const maxSiteFileSize = 1024 * 1024 * 5//MB
const allowedFileType = ["image/png", "image/jpeg", "text/csv"]

const memoSave = (maxFileSize) => multer({
    storage: multer.memoryStorage(),
    limits:{
        fileSize: maxFileSize,
    },
    fileFilter(req, file, cb){
        if(!allowedFileType.includes(file.mimetype)){
            const err = new Error(`Selected file is not allowed to upload pls choose between ${allowedFileType}`)
            err.status = 415
            return cb(err)
        }
        return cb(null, true)
    }
})

// const storage = multer.diskStorage({
//     destination:function(req, file, cb){
//         cb(null, "uploads/")
//     },
//     filename: function(req, file, cb){
//         // cb(null, `${Date.now()}` + "-" + `${filename.fieldname}` )
//         cb(null, `${Date.now()}-${file.fieldname}-${file.originalname}`) 
//     }
// })
// const upload = multer({ dest: "uploads/", memoSave});
// const post = multer({ storage, memoSave });

adminRoutes.post("/upload/stats", memoSave(maxStatsFileSize).single("stats"), saveToDisk, uploadStats);
adminRoutes.post("/upload/sites", memoSave(maxSiteFileSize).array("siteProgress", 5), saveToDisk, uploadSites);
