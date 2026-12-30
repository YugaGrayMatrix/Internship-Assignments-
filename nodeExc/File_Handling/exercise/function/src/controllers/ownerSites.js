import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sitesDir = path.join(__dirname, "../../uploads/sites");

export const ownerSites = (req, res) => {
    try {
        const filename = req.params.filename;
        if (!filename) {
            const err = new Error("Filename is required");
            err.status = 400;
            throw err;
        }

        return res.sendFile(filename, { root: sitesDir });
    } catch (error) {
        return res.status(error.status ?? 400).send("something went wrong");
    }
};