const db = require('../util/database')
const fs = require('fs').promises

async function uploadResume(req, res) {
    userID = parseInt(req.body.userID)
    if (!req.file) {
        return res.status(404).json({ message: "Resume not found" })
    }
    const fileBuffer = await fs.readFile(req.file.path)

    const sql = `Insert into resume(user_id, file) values ($1, $2) returning resume_id`
    const values = [userID, fileBuffer]
    try {
        const result = await db.query(sql, values)
        console.log(result.rows[0])
        res.status(201).json({ message: "Resume uploaded successfully", isUploaded: true, filename: `${req.file.filename}` })
    }
    catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error while uploading resume" })
    } finally {
        await fs.unlink(req.file.path)
        console.log("Upload and file clean up completed")
    }

    // try{
    //     console.log(req.file.filename)
    //     res.status(201).json({message: "Resume uploaded"})
    // } catch(error){
    //     console.error(error)
    //     res.status(500).json({message: "Error while uploading"})
    // }
}

async function getAllUploads(req, res) {
    const sql = `Select upload_id, user_id, filename from uploads`
    try {
        const result = await db.query(sql, [])
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error("Error while fetching data", error)
        return res.status(500).json({ message: "Internal Server error" })
    }
}

module.exports = { uploadResume, getAllUploads }