import multer from "multer";

export const resumeUpload = multer({
    storage: multer.memoryStorage(),
    limits: {fileSize: 5 * 1024 * 1024, files:1},
    fileFilter:(req,file,cb) => {
        if(file.mimetype !== "application/pdf"){
            const error = new Error("Resume must be a PDF file")
            error.status = 400;
            return cb(error)
        }
        cb(null,true)
    },
}).single("resume");