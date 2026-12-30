import express from "express";

export const ownerSites = (req, res) => {
    try {
        return res.send("Here is the site progress")
    } catch (error) {
        return res.status(400).send("something went wrong")
    }
}