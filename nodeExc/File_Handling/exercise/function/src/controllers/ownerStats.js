import express from "express";
import { businessStats } from "../utils/businessStats.js"

export const ownerStats = (req, res) => {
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
        return res.json(businessStats)
    } catch (error) {
        return res.status(400).send("something went wrong")
    }
}