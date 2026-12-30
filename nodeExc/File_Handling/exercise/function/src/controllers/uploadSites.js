import express from "express";
import { pinoLogger } from "../config/pinoLogger.js";


export const uploadSites = (req, res) => {
    const files = req.files ?? [];
    try {

        if (files.length === 0){
            return res.status(422).json({
                type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/422",
                title: "Unprocessable Content",
                status: 422,
                detail: "The request body is invalid and does not meet validation rules",
                instance: "http://localhost:5873/greeting/upload"
            })            
        }

        pinoLogger.info({body: req.body, fileCount : files.length}, "user successfully uploaded file")
        return res.status(201).json({
            message: "File uploaded successfully",
            files,
        })      
  
    } catch (error) {
        return res.status(400).json({
            type:"about:blank",
            title: "Unknown error occured while uploading a file",
            status: 400,
            detail: "Unknown error occured while uploading a file",
            instance: "http://localhost:5873/greeting/:name/upload"
        })        
    }
}