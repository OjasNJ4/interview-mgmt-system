const express = require('express')
const router = express.Router()
const candidateController = require('../controllers/candidateController')

router.get('/candidates', candidateController.getAllCandidates)
router.get('/candidates/:id', candidateController.getCandidateById)
router.post('/candidates', candidateController.createCandidate)
router.put('/candidates/:id', candidateController.updateCandidate)
router.delete('/candidates/:id', candidateController.deleteCandidate)

module.exports = router