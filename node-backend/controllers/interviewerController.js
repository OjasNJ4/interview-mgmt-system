const db = require('../util/database')
const { validateNewUser } = require('../models/user')

async function getAllInterviewers(req, res) {
    try {
        const sql = `SELECT user_id, first_name, last_name, email from users where role='interviewer'`
        const result = await db.query(sql, [])
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error(`Error fetching users: `, error)
        return res.status(500).json({ message: `Internal server error while fetching users` })
    }
}

async function getInterviewerByID(req, res) {
    const userID = parseInt(req.params.id)
    if (isNaN(userID)) {
        return res.status(400).json({ message: "Invalid user ID" })
    }
    try {
        const sql = `SELECT user_id, first_name, last_name, email, role from users WHERE user_id = $1 and role = 'interviewer'`
        const result = await db.query(sql, [userID])
        const user = result.rows[0]

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        return res.status(200).json(user)

    } catch (error) {
        console.error(`Error while fetching user with ID ${userID}`, error)
        return res.status(500).json({ message: "An unexpected error occured" })
    }
}

async function getAllInterviewersForRound(req, res) {
    //round_interviewer table
    //interviewer_user_id to find group_by round_id
    const roundID = parseInt(req.params.id)
    const sql = `SELECT users.first_name, users.last_name, users.user_id FROM
    interview_round JOIN 
    round_interviewer ON interview_round.round_id = round_interviewer.round_id
    JOIN 
    users ON round_interviewer.interviewer_user_id = users.user_id 
    WHERE application_id = $1`
    const interviewers = await db.query(sql, [roundID])
    if (interviewers.rowCount === 0) {
        return res.status(404).json({ "message": "Could not find any interviewers" })
    }
    return res.status(200).json(interviewers.rows)
}

async function createInterviewer(req, res) {
    const userData = req.body
    const isValidated = validateNewUser(userData)
    if (!isValidated.valid) {
        return res.status(400).json({ message: isValidated.message })
    }
    const sql = `INSERT INTO users (first_name, last_name, email, role,  created_at) values ($1, $2, $3,'interviewer', CURRENT_TIMESTAMP)`
    const values = [firstName, lastName, email]
    try {
        const result = await db.query(sql, values)
        if (result.rowCount === 0) {
            return res.status(400).json({ message: `Unable to add Interviewer, missing fields or invalid data` })
        }
        return res.status(201).json({ message: `Interviewer added successfully` })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: `Internal server error` })
    }
}

async function updateInterviewer(req, res) {
    const userID = parseInt(req.params.id)
    const userData = req.body
    try {
        const sql = `Update users set first_name = $1, last_name = $2, email = $3, updated_at = CURRENT_TIMESTAMP WHERE user_id = $4 and role = 'interviewer'`
        const values = [userData.first_name, userData.last_name, userData.email, userID]
        const result = await db.query(sql, values)
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(`Error while updating user ${userID}`)
        return res.status(500).json({ message: `Interal server error` })
    }
}
async function deleteInterviewer(req, res) {
    const userID = parseInt(req.params.id)
    try {
        const sql = `Delete from users where user_id = $1 and role = 'interviewer'`
        const result = await db.query(sql, [userID])
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "User not found" })
        }
        return res.status(204).send()
    } catch (error) {
        console.error(`Error while deleting user  ${userID}`)
        return res.status(500).json({ message: `Internal server error` })
    }
}

module.exports = { getAllInterviewers, getInterviewerByID, updateInterviewer, deleteInterviewer, createInterviewer, getAllInterviewersForRound }