// assign time/date from date picker? (front end)
//normal CRU operations, no delete (can just change status)
//all the interviewers for one round round_interviewer table and pk is round_id + interviewer_user_id

const db = require('../util/database')

async function createInterview(req, res) {
    const sql = `INSERT into interview_round (application_id, round_number, round_type, start_ts, end_ts, outcome, created_at) values ($1, $2, $3, $4, $5, 'pending', CURRENT_TIMESTAMP)`
    const { applicationID, roundNum, roundType, startTime, endTime } = req.body
    const values = [applicationID, roundNum, roundType, startTime, endTime]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            console.log("Error creating interview")
            return res.status(500).json({ message: "Internal server error" })
        }
        return res.status(201).json({ message: "Interview scheduled successfully" })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function updateInterviewOutcome(req, res) {
    const sql = `UPDATE interview_round SET outcome = $1, updated_at = CURRENT_TIMESTAMP WHERE round_id = $2`
    const roundID = parseInt(req.params.id)
    const { outcome } = req.body
    const values = [outcome, roundID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            console.log("Interview not found")
            return res.status(404).json({ message: "Interview not found" })
        }
        return res.status(200).json({ message: "Outcome updated successfully" })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function updateInterviewTime(req, res) {
    const sql = `UPDATE interview_round SET start_ts = $1, end_ts=$2, updated_at = CURRENT_TIMESTAMP WHERE round_id= $3`
    const roundID = parseInt(req.params.id)
    const { startTime, endTime } = req.body
    const values = [startTime, endTime, roundID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            console.log("Interview Not found")
            return res.status(404).json({ message: "Interview not found" })
        }
        return res.status(200).json({ message: "Timing updated successfully" })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function getAllInterviews(req, res) {
    const sql = `SELECT round_id, application_id, round_number, round_type, outcome from interview_round`
    try {
        const result = await db.query(sql, [])
        if (result.rowCount === 0) {
            console.log("Error fetching interviews")
            return res.status(500).json({ message: "No interviews available" })
        }
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function getInterviewByID(req, res) {
    const sql = `SELECT round_id, application_id, round_number, round_type, outcome from interview_round where round_id = $1`
    const interviewID = parseInt(req.params.id)
    try {
        const result = await db.query(sql, [interviewID])
        if (result.rowCount === 0) {
            console.log("No interviews found")
            return res.status(404).json({ message: "Interview not found" })
        }
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

module.exports = { createInterview, updateInterviewOutcome, updateInterviewTime, getAllInterviews, getInterviewByID }