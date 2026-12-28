import express from "express";

export function helloUser(req, res){
    try {
        return res.send("Hello user!!")
    } catch (error) {
        return res.status(400).send("Error", error.message)
    }
}