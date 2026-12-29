import express from "express";
import { businessStates } from "../utils/businessStates.js"

export const ownerStates = (req, res) => {
    try {
        // return res.json({
        //   "success": true,
        //   "message": "Data sent successfully",
        //   "data": {
        //     "totalOrder": 42,
        //     "pending": 10,
        //     "delivered": 32
        //   },
        //   "meta": {
        //     "timestamp": "2026-12-23T06:47:00Z"
        //   }
        // })
        return res.json(businessStates)
    } catch (error) {
        return res.status(400).send("something went wrong")
    }
}