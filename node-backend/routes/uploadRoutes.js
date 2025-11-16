const express = require('express')
const router = express.Router()
const { uploadResume, getAllUploads } = require('../controllers/uploadController')
const upload = require('../util/upload')

router.post('/uploads', upload.single('resume'), uploadResume)
router.get('/uploads', getAllUploads)

module.exports = router