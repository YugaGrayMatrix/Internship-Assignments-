import path, { extname } from "path";

const notes = "./pathAndOSNotes.txt";

const fileExtName = path.extname(notes)
console.log("extension of notes file is", fileExtName)

const absolutePath = path.resolve(notes)
console.log("absolute path is", absolutePath)

const joinedPath = path.join("docs", "notes", "pathAndOSNotes.txt");
console.log("joined path segments", joinedPath);
// what is the purpose ??

const messyPath = "Gray Matri /Desktop\/Internship-Assignments-\\pathAndOSNotes.txt";
console.log("messy path to neat path:-", path.normalize(messyPath));
// purpose ??

console.log("is give path absolute", path.isAbsolute("/notes.txt"));
console.log("is give path absolute", path.isAbsolute(absolutePath));

const baseName =  path.basename(notes);
console.log("base name of notes", baseName);
console.log("base name without ext", path.basename(notes, ".txt"));

const rootDir = path.dirname(absolutePath)
console.log("give root directory name", rootDir);

const parsedPath = path.parse(absolutePath);
console.log("string to obj", parsedPath);

const formattedPath = path.format(parsedPath);
console.log("construct path string from obj", formattedPath);

// const relativePath = path.relative(path.dirname(absolutePath), absolutePath);
// console.log("10. path.relative():", relativePath);

console.log("platform specific path seg sep", path.sep);

console.log("path.delimiter:", path.delimiter);