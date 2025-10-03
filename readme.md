# 📂 Web Images Optimeizer

A Node.js + Express application that allows you to:

- Upload an **Excel file** containing product/image data and insert it into a MySQL database.
- Upload multiple **images**, automatically rename them based on database records, and generate **resized versions** (thumbnails & main images).
- Frontend built with **Bootstrap** for a modern, responsive UI.
- Supports **progress bar** and **success/error alerts** on the client side.

---

## 🚀 Features

- Upload Excel (`.xlsx`) files and store data in MySQL.
- Upload multiple images at once (up to 200).
- Match uploaded images with DB records by original name.
- Automatically rename and save images into organized folders.
- Generate two resized versions of images:
  - `thumbnails_200x200`
  - `mainImages_1000x1000`
- Save unmatched images into a `restOfImages` folder.
- Responsive web interface with Bootstrap, progress bar, and alerts.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express
- **Database**: MySQL (using `mysql2`)
- **File Upload**: Multer
- **Image Processing**: Sharp
- **Frontend**: HTML, Bootstrap 5, AJAX (XMLHttpRequest for progress tracking)

---

## 📂 Project Structure

```
webimages-uploader/
│
├── index.js                # Main server file
├── package.json            # Project dependencies
├── imgResize.js            # Image resize helper (Sharp)
├── /uploads                # Uploaded & processed images (auto-created)
│
├── /dbConnection           # Database connection logic
├── /middleWare             # File upload & resize helpers
└── public/                 # Frontend HTML (Uploader UI)
```

---

## ⚙️ Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Ahmmos/webimages-uploader.git
   cd webimages-Optimizer
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure MySQL database:

   - Create a database.
   - Create a table:
     ```sql
     CREATE TABLE imagechanger (
       id INT AUTO_INCREMENT PRIMARY KEY,
       original_name VARCHAR(255),
       family_name VARCHAR(255),
       sku VARCHAR(255),
       mpn VARCHAR(255),
       image_name VARCHAR(255),
       category_code VARCHAR(255)
     );
     ```
   - Update `dbConnection/dbConnection.js` with your MySQL credentials.

4. Start the server:
   ```bash
   node index.js
   ```
   Server runs at: **http://localhost:3000**

---

## 🌐 Usage

1. Open the uploader UI (HTML page in `public/` or create your own).
2. Upload your Excel file first (`/upload`).
3. Upload images (`/image-uploads`).
   - If an image matches DB entry → it is renamed and resized.
   - If no match → saved in `restOfImages`.
4. View success/error alerts directly on the page.
5. Progress bar shows upload status.

## 📄 License

This project is licensed under the **MIT License** – free to use and modify.

---

👨‍💻 Developed by [Ahmed Mostafa](https://github.com/Ahmmos)
