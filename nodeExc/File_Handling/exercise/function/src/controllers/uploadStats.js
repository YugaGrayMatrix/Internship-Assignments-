import express from "express";
import { pinoLogger } from "../config/pinoLogger.js";
import fs from "fs/promises";

export const uploadStats = async(req, res) => {
    const { body, file } = req
    try {
        if(!req.file){
            return res.status(422).json({
                type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/422",
                title: "Unprocessable Content",
                status: 422,
                detail: "The request body is invalid and does not meet validation rules",
                instance: "http://localhost:5873/greeting/upload"
            })
        }
        
        const raw = await fs.readFile(file.path, "utf8");
        const data = JSON.parse(raw);

        // pinoLogger.info({body, file}, "user successfully uploaded file")
        return res.status(201).json({
            message: "File uploaded successfully",
            data,
        })
    } catch (error) {
        return res.status(400).json({
            type:`https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/400`,
            title: "Unknown error occured while uploading a file",
            status: 400,
            detail: "Unknown error occured while uploading a file",
            instance: req.originalUrl
        })
    }
}