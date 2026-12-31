import path from "path";
import fs from "fs";
import { mkConfig, generateCsv, asString } from "export-to-csv";


const ALLOWED_FOLDERS = {
  sites: path.resolve("uploads/sites"),
  stats: path.resolve("uploads/stats"),
};

export const ownerDownload = async (req, res, next) => {
  const csvConfig = mkConfig({ useKeysAsHeaders: true });
  try {
    const { folder, filename } = req.params;
    const baseDir = ALLOWED_FOLDERS[folder];

    if (!baseDir) {
      return res.status(400).json({
        type: "about:blank",
        title: "Invalid Folder",
        status: 400,
        detail: "Folder must be either 'sites' or 'stats'.",
        instance: req.originalUrl,
      });
    }

    const safeName = path.basename(filename || "");
    if (!safeName || safeName !== filename) {
      return res.status(400).json({
        type: "about:blank",
        title: "Invalid Filename",
        status: 400,
        detail: "Invalid file path.",
        instance: req.originalUrl,
      });
    }

    const filePath = path.join(baseDir, safeName);

    if (path.extname(safeName).toLowerCase() === ".json") {
      let rows;
      try {
        rows = JSON.parse(await fs.promises.readFile(filePath, "utf8"));
      } catch (error) {
        if (error.code === "ENOENT") {
          return res.status(404).json({
            type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404",
            title: "Not Found",
            status: 404,
            detail: "Requested file does not exist.",
            instance: req.originalUrl,
          });
        }
        return res.status(422).json({
          type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/422",
          title: "Unprocessable Content",
          status: 422,
          detail: "File is not valid JSON.",
          instance: req.originalUrl,
        });
      }

      if (!Array.isArray(rows) || rows.length === 0) {
        return res.status(422).json({
          type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/422",
          title: "Unprocessable Content",
          status: 422,
          detail: "JSON file must contain a non-empty array of objects.",
          instance: req.originalUrl,
        });
      }

      const csv = asString(generateCsv(csvConfig)(rows));
      res.attachment(`${path.parse(safeName).name}.csv`);
      return res.send(csv);
    }

    const stream = fs.createReadStream(filePath);

    stream.on("open", () => {
      res.attachment(safeName);
      stream.pipe(res);
    });

    stream.on("error", (error) => {
      if (res.headersSent) return;

      if (error.code === "ENOENT") {
        return res.status(404).json({
          type: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404",
          title: "Not Found",
          status: 404,
          detail: "Requested file does not exist.",
          instance: req.originalUrl,
        });
      }

      return next(error);
    });

    return;
    } catch (error) {
      return res.status(400).send("something went wrong");
    }
  };

    // return res.download(filePath, safeName, (error) => {
    //   if (!error) return;
    //   if (res.headersSent) return;

    //   if (error.code === "ENOENT") {
    //     return res.status(404).json({
    //       type: "about:blank",
    //       title: "Not Found",
    //       status: 404,
    //       detail: "Requested file does not exist.",
    //       instance: req.originalUrl,
    //     });
    //   }

    //   return next(error);
    // });
//   } catch (error) {
//     return res.status(400).send("something went wrong");
//   }
// };
