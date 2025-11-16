const multer = require('multer')
const path = require('path');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads')
    },
    filename: function (req, file, cb) {
        const userID = req.body.userID
        const uniqueSuffix = Date.now()
        const fileExtension = path.extname(file.originalname)
        const finalFilename = `${userID}-${uniqueSuffix}${fileExtension}`
        cb(null, finalFilename)
    }
})
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        if (file.mimetype === 'application/pdf') {
            cb(null, true)
        } else {
            cb(null, false)
        }
    }
})

module.exports = upload