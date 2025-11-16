const express = require('express')
const router = express.Router()
const hrController = require('../controllers/hrController')

router.get('/hr', hrController.getAllHR)
router.get('/hr/:id', hrController.getHRByID)
router.put('/hr/:id', hrController.updateHR)
router.delete('/hr/:id', hrController.deleteHR)
router.post('/hr', hrController.createHR)

module.exports = router
