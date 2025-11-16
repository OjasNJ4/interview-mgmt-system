//user CRUD operations go here

//getAllUsers, getUserByID, createUser, updateUser, deleteUser
const { validateNewUser } = require('../models/user')
const db = require('../util/database')

async function getAllUsers(req, res) {
    try {
        const sql = `SELECT user_id, first_name, last_name, email, role from users`
        const result = await db.query(sql, [])
        return res.status(200).json(result.rows)
    } catch (error) {
        console.error(`Error fetching users: `, error)
        return res.status(500).json({ message: `Internal server error while fetching users` })
    }
}

async function getUserByID(req, res) {
    const userID = parseInt(req.params.id)
    if (isNaN(userID)) {
        return res.status(400).json({ message: "Invalid user ID" })
    }
    try {
        const sql = `SELECT user_id, first_name, last_name, email, role from users WHERE user_id = $1`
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

async function createUser(req, res) {
    const userData = req.body
    const isValidated = validateNewUser(userData)
    if (!isValidated.valid) {
        return res.status(400).json({ message: isValidated.message })
    }
    try {
        const sql = `INSERT into users (first_name, last_name, email, role, created_at) values ($1, $2, $3, $4, CURRENT_TIMESTAMP) returning user_ID`
        values = [userData.first_name, userData.last_name, userData.email, userData.role]
        const result = await db.query(sql, values)
        return res.status(201).json(result.rows[0])
    } catch (error) {
        console.error(`Error while creating user`, error)
        return res.status(500).json({ message: `Internal server error` })
    }
}

async function updateUser(req, res) {
    const userID = parseInt(req.params.id)
    const userData = req.body
    const isValidated = validateNewUser(userData)
    if (!isValidated.valid) {
        return res.status(400).json({ message: isValidated.message })
    }
    try {
        const sql = `Update users set first_name = $1, last_name = $2, email = $3, updated_at = CURRENT_TIMESTAMP WHERE user_id = $4`
        const values = [userData.first_name, userData.last_name, userData.email, userID]
        const result = await db.query(sql, values)
        return res.status(200).json(result.rows[0])
    } catch (error) {
        console.error(`Error while updating user ${userID}`)
        return res.status(500).json({ message: `Interal server error` })
    }
}

async function deleteUser(req, res) {
    const userID = parseInt(req.params.id)
    try {
        const sql = `Delete from users where user_id = $1`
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

module.exports = { getAllUsers, getUserByID, createUser, updateUser, deleteUser }