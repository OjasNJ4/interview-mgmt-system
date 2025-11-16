const express = require('express')
const router = express.Router()
const feedbackController = require('../controllers/feebackController')

router.get('/feedback', feedbackController.getAllFeedback)
router.get('/feedback/:id', feedbackController.getFeedbackByID)
router.post('/feedback', feedbackController.createFeedback)
router.patch('/feedback/:id', feedbackController.updateFeedback)

module.exports = router