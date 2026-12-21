import fs from "node:fs";

const buf = Buffer.alloc(1024);
const inputFile = "./nodeExc/nodeFundamentals/File_system_operations/input.txt";

console.log("opening file!");
fs.open(inputFile, "r+", (err, fd) => {
  if (err) return console.error(err);

  // 1. Initial read via file descriptor
  fs.read(fd, buf, 0, buf.length, 0, (err, bytes) => {
    if (err) console.error(err);

    console.log(`${bytes} bytes read`);
    if (bytes > 0) {
      console.log("Initial buffer read:", buf.subarray(0, bytes).toString());
    }

    // Close fd before mutating/re-reading
    fs.close(fd, (closeErr) => {
      if (closeErr) console.error(closeErr);

      // 2. Append to the file
      fs.appendFile(inputFile, ". I am Yug", "utf8", (appendErr) => {
        if (appendErr) return console.error(appendErr);

        // 3. Read the file after appending
        fs.readFile(inputFile, "utf8", (readErr, afterAppendData) => {
          if (readErr) return console.error(readErr);

          console.log("reading file after append:-", afterAppendData);

          // 4. Operation AFTER successful reading (e.g., write new content & verify)
          fs.writeFile(inputFile, "Geeks For Geeks", "utf8", (writeErr) => {
            if (writeErr) return console.error(writeErr);

            console.log("Data written successfully!");
            fs.readFile(inputFile, "utf8", (finalErr, finalData) => {
              if (finalErr) return console.error(finalErr);
              console.log("Final read after write:", finalData);
            });
          });
        });
      });
    });
  });
});
