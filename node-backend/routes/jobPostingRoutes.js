const express = require('express')
const router = express.Router()
const jobPostingController = require('../controllers/jobPostingController')

router.post('/jobPostings', jobPostingController.createJobPosting)
router.get('/jobPostings', jobPostingController.getAllJobPostings)
router.get('/jobPostings/:id', jobPostingController.getJobPostingByID)
router.put('/jobPostings/:id', jobPostingController.updateJobPosting)
router.patch('/jobPostings/status/:id', jobPostingController.updateJobPostingStatus)
router.delete('/jobPostings/:id', jobPostingController.deleteJobPosting)

module.exports = router