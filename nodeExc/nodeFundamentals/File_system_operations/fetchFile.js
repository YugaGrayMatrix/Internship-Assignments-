import fs from "fs";

// Synchronous read
const input = "./nodeExc/nodeFundamentals/File_system_operations/input.txt"
const pathAndOSNotes = "../Path_and_OS/pathAndOSNotes.txt"

//method 1
const data = fs.readFileSync(input)

// method 2
const readInput = fs.readFileSync(new URL(pathAndOSNotes, import.meta.url));

console.log("Synchronous read: " + data.toString())
console.log("Synchronous read: " + readInput.toString());

// Asynchronous read
fs.readFile("nodeExc/nodeFundamentals/File_system_operations/input.txt", function (err, data) {
	// if (err === null) {
	// 	return console.error("Something went wrong");
	// }
	if (err){
		return console.log("something went wrong")
	}
	return console.log("Asynchronous read: " + data.toString());
});

