const axios = require('axios')
const { validateNewUser } = require('../models/user')

const getAllCandidates = async (_, res) => {
    const url = 'http://localhost:8080/api/v1/candidates'
    try {
        const result = await axios.get(url)
        return res.status(result.status).json(result.data)

    } catch (error) {
        console.error("Error while fetching data", error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

const getCandidateById = async (req, res) => {
    const userID = parseInt(req.params.id)
    const url = `http://localhost:8080/api/v1/candidates/${userID}`
    try {
        const result = await axios.get(url)
        return res.status(result.status).json(result.data)
    } catch (error) {
        console.error(`Error while fetching candidate`, error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

const createCandidate = async (req, res) => {
    const userData = req.body
    const isValidated = validateNewUser(userData)
    if (!isValidated.valid) {
        return res.status(400).json({ message: "Missing data or invalid inputs" })
    }
    const url = `http://localhost:8080/api/v1/candidates`
    try {
        const result = await axios.post(url, userData)
        return res.status(result.status).json(result.data)
    } catch (error) {
        console.error(`Error while creating candidate`, error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

const updateCandidate = async (req, res) => {
    const userID = parseInt(req.params.id)
    const userData = req.body
    const isValidated = validateNewUser(userData)
    if (!isValidated.valid) {
        return res.send(400).json({ message: "Invalid input or missing fields" })
    }
    const url = `http://localhost:8080/api/v1/candidates/${userID}`
    try {
        const result = await axios.put(url, userData)
        return res.status(result.status).json(result.data)
    } catch (error) {
        console.error(`Error while updating candidate ${userID}`, error)
        return res.status(500).json({ message: "Internal server error" })
    }
}

const deleteCandidate = async (req, res) => {
    const userID = parseInt(req.params.id)
    const url = `http://localhost:8080/api/v1/candidates/${userID}`
    try {
        const result = await axios.delete(url)
        return res.status(result.status).send()
    } catch (error) {
        console.error(`Error while deleting candidate ${userID}`)
        return res.status(500).json({ message: "Internal server error" })
    }
}

module.exports = { getAllCandidates, getCandidateById, createCandidate, updateCandidate, deleteCandidate }