import fs from "fs/promises";
import path from "path";
import csvtojson from "csvtojson";

export async function saveToDisk(req, res, next) {
  try {
    await fs.mkdir("uploads", { recursive: true });

    if (req.file) { //using "files" to segregate to save into upload/stats
      const baseName = req.file.originalname.replace(/\.csv$/i, "");
      const filename = `${Date.now()}-${req.file.fieldname}-${baseName}.json`;
      const filepath = path.join("uploads/stats", filename);
      const data = await csvtojson().fromString(req.file.buffer.toString("utf8"));
      await fs.writeFile(filepath, JSON.stringify(data, null, 2), "utf8");
      req.file.filename = filename;
      req.file.path = filepath;
    }

    if (req.files) { //using "files" to segregate to save into upload/sites
      for (const file of req.files) {
        const filename = `${Date.now()}-${file.fieldname}-${file.originalname}`;
        const filepath = path.join("uploads/sites", filename);
        await fs.writeFile(filepath, file.buffer);
        file.filename = filename;
        file.path = filepath;
      }
    }

    next();
  } catch (error) {
    next(error);
  }
}