import fs from "fs";

const inputFile = "./temp.txt"

console.log("Here is the buffer data of temp.txt file:-", fs.readFileSync(new URL(inputFile, import.meta.url)))