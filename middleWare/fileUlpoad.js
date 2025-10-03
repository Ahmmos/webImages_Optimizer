import multer from "multer"

// dont forget to create folder called "uploads" and to use ==> app.use(static())


// main function to upload file
// storage ==> full control of the file you upload , 
// fileFilter ==> control which files should be uploaded and which should be skipped.   

export const fileUpload = (folderName) => {
    // disk storage gives you full control of the file you upload 
    // there is something called memoryStorage for store in memory  

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
           
            // null represent the error 
            cb(null, `uploads/${folderName}`)
        },
    })
    //fileFilter to control which files should be uploaded and which should be skipped.
    function fileFilter(req, file, cb) {
        if (file.mimetype.startsWith("image") || file.mimetype.startsWith("application")) {
            // To accept the file pass `true`, like so:        
            cb(null, true)
        } else {
            // To reject this file pass `false`, like so:
            cb("you can upload excel or images file type only", false)
        }
    }
    const upload = multer({
        storage, fileFilter, limits: {
            fileSize: 8 * 1024 * 1024 //4MB
        }
    })
    return upload
}


