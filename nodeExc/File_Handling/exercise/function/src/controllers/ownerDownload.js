import path from "path";
import fs from "fs";

const ALLOWED_FOLDERS = {
  sites: path.resolve("uploads/sites"),
  stats: path.resolve("uploads/stats"),
};

export const ownerDownload = (req, res, next) => {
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

//     return res.download(filePath, safeName, (error) => {
//       if (!error) return;
//       if (res.headersSent) return;

//       if (error.code === "ENOENT") {
//         return res.status(404).json({
//           type: "about:blank",
//           title: "Not Found",
//           status: 404,
//           detail: "Requested file does not exist.",
//           instance: req.originalUrl,
//         });
//       }

//       return next(error);
//     });
//   } catch (error) {
//     return res.status(400).send("something went wrong");
//   }
// };
