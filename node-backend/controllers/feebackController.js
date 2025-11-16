//auto redirect upon changing interview status to done?

//average of scores on rating system? or one score only?

const db = require('../util/database')

async function getAllFeedback(req, res) {
    const sql = `SELECT feedback_id, round_id, interviewer_user_id, rating, comments FROM feedback`
    try {
        const result = await db.query(sql, [])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "No feedback found" })
        }
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function getFeedbackByID(req, res) {
    const sql = `SELECT feedback_id, round_id, interviewer_user_id, rating, comments FROM feedback WHERE feedback_id = $1`
    const feedbackID = req.params.id
    const values = [feedbackID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(404).json({ message: `Feedback for ${feedbackID} not found` })
        }
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

async function createFeedback(req, res) {
    const sql = `INSERT INTO feedback (round_id, interviewer_user_id, rating, comments, created_at) values($1, $2, $3, $4, CURRENT_TIMESTAMP)`
    const { roundID, interviewerID, rating, comments } = req.body
    const values = [roundID, interviewerID, rating, comments]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(500).json({ message: `Error while creating feedback` })
        }
        return res.status(201).json(result.rows[0])
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: `Internal server error` })
    }
}

async function updateFeedback(req, res) {
    const sql = `UPDATE feedback SET rating = $1, comments = $2, updated_at = CURRENT_TIMESTAMP WHERE feedback_id = $3`
    const { rating, comments } = req.body
    const feedbackID = parseInt(req.params.id)
    const values = [rating, comments, feedbackID]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "feedback not found" })
        }
        return res.status(200).json({ message: `Feedback ${feedbackID} updated successfully` })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: `Internal server error` })
    }
}

module.exports = { getAllFeedback, getFeedbackByID, createFeedback, updateFeedback }