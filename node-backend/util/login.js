const { createUser } = require('../controllers/userController')

const initialiseUser = async (req, res) => {
    try {
        const result = await createUser(req)
        return res.status(result.status).json(result.data)

    } catch (error) {
        console.error(`Error while creating user`, error)
        return res.status(500).json({ message: "Internal server error" })
    }
    //local storage = email_id
    //query to find user_id where email_id = the local storage one
}

module.exports = { initialiseUser }
