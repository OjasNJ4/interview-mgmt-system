const express = require('express')
const router = express.Router();
const applicationController = require('../controllers/applicationController')

router.get('/applications', applicationController.getAllApplications)
router.get('/applications/:id', applicationController.getApplicationByID)
router.patch('/applications:id', applicationController.updateApplicationStatus)
router.post('/applications/:id', applicationController.createApplication)

module.exports = router