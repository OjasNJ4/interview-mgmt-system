//create an application?, view all, view by id, update (only status), update all fields?
//dont need delete here, we can just update status to cancelled/rejected

// job_posting_id    INTEGER NOT NULL REFERENCES job_posting(job_posting_id) ON DELETE CASCADE,
// applied_at        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
// status            VARCHAR(20) NOT NULL DEFAULT 'Applied'
// CHECK (status IN ('Applied','Screening','Interviewing','Offered','Hired','Rejected')),

const db = require('../util/database')

async function createApplication(req, res) {
    const sql = `INSERT into candidate_application (job_posting_id, applied_at, status, created_at) values ($1, CURRENT_TIMESTAMP, $2, $3, CURRENT_TIMESTAMP)`
    const jobPostingID = parseInt(req.params.id)
    const status = 'Applied'
    const values = [jobPostingID, status]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            console.log("Unable to apply for job")
            return res.json(500).json({ message: "Error while applying" })
        }
        return res.json(200).json({ message: "Applied successfully" })
    } catch (error) {
        console.error(error)
        return res.send(500).json("Internal server Error")
    }
}

async function getAllApplications(_, res) {
    const sql = `SELECT job_posting_id, applied_at, status FROM candidate_application`
    try {
        const result = await db.query(sql, [])
        if (result.rowCount === 0) {
            console.log("No applications to show")
            return res.status(404).json({ message: `Applications not found` })
        }
        console.log(result.rows)
        return res.json(200).json(result.rows)
    } catch (error) {
        console.error(error)
        return res.json(500).json({ message: "Error while fetching applications" })
    }
}

async function getApplicationByID(req, res) {
    const sql = `SELECT job_posting_id, applied_at, status FROM candidate_application WHERE application_id = $1`
    const applicationID = parseInt(req.params.id)
    try {
        const result = await db.query(sql, [applicationID])
        console.log(result.rows[0])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: `Application with Id : ${applicationID} not found` })
        }
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error while fetching application data" })
    }
}

async function updateApplicationStatus(req, res) {
    const sql = `UPDATE candidate_application SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE application_id = $3`
    const { status, userID } = req.body
    const applicationID = parseInt(req.params.id)
    const values = [status, userID, applicationID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(404).json({ message: `Unable to find application with id : ${applicationID}` })
        }
        return res.status(200).json({ message: `Application ${applicationID} status updated successfully` })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Error while updating the application" })
    }
}

module.exports = { createApplication, getAllApplications, getApplicationByID, updateApplicationStatus }