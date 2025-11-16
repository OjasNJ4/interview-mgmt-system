const express = require('express')
const router = express.Router()
const interviewerController = require('../controllers/interviewerController')

router.get('/interviewers', interviewerController.getAllInterviewers)
router.get('/interviewers/:id', interviewerController.getInterviewerByID)
router.put('/interviewers/:id', interviewerController.updateInterviewer)
router.delete('/interviewers/:id', interviewerController.deleteInterviewer)
router.post('/interviewers', interviewerController.createInterviewer)
router.get('/interviewers/roundInterviewers/:id', interviewerController.getAllInterviewersForRound)

module.exports = router
