import express from "express";
import xlsx from "xlsx";
import { fileUpload } from "./middleWare/fileUlpoad.js";
import { dbConnection } from "./dbConnection/dbConnection.js";
import fs, { mkdirSync } from "fs";
import path from "path";
import imgResize from "./middleWare/imgResize.js";

const app = express();
const port = 3000 || process.env.PORT;

app.use(express.json())
app.use("/uploads", express.static('uploads'))


// Database connection
const connect = dbConnection()




// Upload Excel file and insert into DB
app.post("/upload", fileUpload("excel").single("excelFile"), (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded.");

  // Read Excel file
  const workbook = xlsx.readFile(req.file.path);

  const sheetName = workbook.SheetNames[0];

  const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

  // Insert into MySQL
  sheetData.forEach((row) => {
    const {
      "Original Name": original_name,
      "Family Name": family_name,
      "SKU": sku,
      "MPN": mpn,
      "Image Name": image_name,
      "Unnamed: 6": category_code
    } = row;

    connect.query(
      "INSERT INTO imagechanger (original_name, family_name, sku, mpn, image_name, category_code) VALUES (?, ?, ?, ?, ?, ?)",
      [original_name, family_name, sku, mpn, image_name, category_code],
      (err) => {
        if (err) console.error(err);
      }
    );
  });
  res.send("Excel uploaded and data inserted!");
});

// upload image and change image_name in db
const createFolderAndFilePath = (folderName, originalName) => {
  const folderPath = path.join("uploads", folderName);
  fs.mkdirSync(folderPath, { recursive: true });

  const filePath = path.join(folderPath, originalName);
  return { folderPath, filePath };
};

// Create resized image and save it to folder
async function createResizedImage(image, newName, width, height, basePath, folderName) {
  const location = path.join(basePath, folderName);
  fs.mkdirSync(location, { recursive: true });

  await imgResize(image, newName, width, height, location);
  return location;
}

app.post('/image-uploads', fileUpload("finished").array('images', 200), async (req, res, next) => {
  // req.files is array of `photos` files
  // req.body will contain the text fields, if there were any
  const files = req.files || [];
  if (files.length === 0) return res.status(400).send('No files uploaded.');

  for (const image of files) {
    const originalName = image.originalname.split(/[-.]+/)[0];
    const [rows] = await connect.promise().execute(
      `SELECT image_name FROM imagechanger WHERE original_name = '${originalName}'LIMIT 1`,
    );

    if (rows.length > 0) {
      // Rename file on disk
      const newName = rows[0].image_name + ".jpg";
      const { filePath, folderPath } = createFolderAndFilePath("finished", newName);
      await fs.promises.rename(image.path, filePath);

      // Create resized images
      await createResizedImage(filePath, newName, 200, 200, folderPath, "thumbnails_200x200");
      await createResizedImage(filePath, newName, 1000, 1000, folderPath, "mainImages_1000x1000");
    } else {
      // Save unprocessed images to a separate folder
      const { folderPath } = createFolderAndFilePath("finished", image.originalname);
      const newPath = path.join(folderPath, "restOfImages");
      await fs.promises.mkdir(newPath, { recursive: true });
      await fs.promises.rename(image.path, path.join(newPath, image.originalname));
    }
  }
  res.send('images uploaded!');
});
// Start server
app.get("/", (req, res) => {
  res.send("Hello Ahmed!");
});
app.listen(port, () => console.log(`Server running at port ${port}`));

