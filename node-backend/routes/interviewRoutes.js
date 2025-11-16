const express = require('express')
const router = express.Router()
const interviewController = require('../controllers/interviewController')

router.get('/interviews', interviewController.getAllInterviews)
router.get('/interviews/:id', interviewController.getInterviewByID)
router.post('/interview', interviewController.createInterview)
router.patch('/interview/result/:id', interviewController.updateInterviewOutcome)
router.patch('/interview/time/:id', interviewController.updateInterviewTime)

module.exports = router