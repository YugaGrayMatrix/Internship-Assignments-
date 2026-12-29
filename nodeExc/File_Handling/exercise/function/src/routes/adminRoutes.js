import express from "express";
import multer from "multer";
import { uploadStates } from "../controllers/uploadStates.js";
import { uploadSites } from "../controllers/uploadSites.js"
import { saveToDisk } from "../middlewares/saveToDisk.js";

export const adminRoutes = express.Router();

const allowedFileSize = 1024 * 1024 * 5//MB
const allowedFileType = ["text/plain", "image/png", "image/jpeg"]

const memoSave = multer({
    storage: multer.memoryStorage(),
    limits:{
        fileSize: allowedFileSize,
    },
    fileFilter(req, file, cb){
        if(!allowedFileType.includes(file.mimetype)){
            const err = new Error(`Selected file is not allowed to upload pls choose between ${allowedFileType}`)
            err.statusCode = 415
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

adminRoutes.post("/upload/states", memoSave.single("states"), saveToDisk, uploadStates);
adminRoutes.post("/upload/sites", memoSave.array("siteProgress", 5), saveToDisk, uploadSites);
