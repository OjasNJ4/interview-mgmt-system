const { HttpStatusCode } = require('axios')
const db = require('../util/database')

// anything apart from CRUD here? job postings table to placed for reference

// job_posting_id SERIAL PRIMARY KEY,
//   role_name      VARCHAR(120) NOT NULL,
//   location       VARCHAR(120),
//   status         VARCHAR(20)  NOT NULL DEFAULT 'Open'
//                  CHECK (status IN ('Open','Closed','OnHold')),
//   openings       INTEGER      NOT NULL DEFAULT 1 CHECK (openings >= 0),

async function createJobPosting(req, res) {
    const sql = `INSERT INTO job_postings (role_name, location, status, openings, created_at) values ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)`
    const { roleName, location, status, openings } = req.body
    try {
        const values = [roleName, location, status, openings]
        const result = await db.query(sql, values)
        console.log(result.rowCount)
        return res.status(201).json({
            message: "Job Posting created successfully", jobDetails: {
                role: roleName,
                location: location,
                status: status,
                openings: openings
            }
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error while creating job posting" })
    }
}

async function getAllJobPostings(req, res) {
    const sql = `Select job_id, role_name, location, status, openings from job_postings`
    try {
        const result = await db.query(sql, [])
        console.log(result.rows)
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "Error while fetching Job Postings" })
    }
}

async function getJobPostingByID(req, res) {
    const sql = `SELECT job_id, role_name, location, status, openings FROM job_postings WHERE job_id = $1`
    const jobID = parseInt(req.params.id)
    try {
        const result = await db.query(sql, [jobID])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Job Posting not found" })
        }
        console.log(result.rows[0])
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error while fetching Job Posting" })
    }
}

async function updateJobPosting(req, res) {
    const sql = `UPDATE job_postings SET role_name = $1, location = $2, status = $3, openings = $4, updated_at = CURRENT_TIMESTAMP WHERE job_id = $6`
    const { roleName, location, status, openings, userID } = req.body
    const jobID = parseInt(req.params.id)
    const values = [roleName, location, status, openings, jobID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Job Posting not found" })
        }
        console.log(result.rows[0])
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error while updating Job Posting" })
    }
}

async function updateJobPostingStatus(req, res) {
    const sql = `UPDATE job_postings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE job_id = $2`
    const jobID = parseInt(req.params.id)
    const status = req.body

    try {
        const result = await db.query(sql, [status])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: `Job posting with ${jobID} not found` })
        }
        return res.status(200).json({ message: `Job with id ${jobID} updated successfully` })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: `Internal server error` })
    }
}

async function deleteJobPosting(req, res) {
    const sql = `DELETE FROM job_posting where job_id = $1`
    const jobID = parseInt(req.params.id)
    try {
        const result = await db.query(sql, [jobID])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Job Posting not found" })
        }
        return res.status(204).send()
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error while deleting Job Posting" })
    }
}

module.exports = { createJobPosting, getAllJobPostings, getJobPostingByID, updateJobPosting, updateJobPostingStatus, deleteJobPosting }