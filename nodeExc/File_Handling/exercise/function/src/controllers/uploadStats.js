import express from "express";
import { pinoLogger } from "../config/pinoLogger.js";
import csvtojson from "csvtojson";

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

        const data = await csvtojson().fromFile(file.path);

        // pinoLogger.info({body, file}, "user successfully uploaded file")
        return res.status(201).json({
            message: "File uploaded successfully",
            data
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